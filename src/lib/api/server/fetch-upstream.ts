import "server-only";

import { randomUUID } from "node:crypto";

import { ApiError } from "../errors/api-error";
import { getApiBaseUrl } from "./api-env";
import { buildBackendUrl, type ApiGroup } from "./build-backend-url";
import { buildUpstreamHeaders } from "./build-upstream-headers";
import { buildUpstreamRequestInit } from "./build-upstream-request-init";

type FetchUpstreamOptions = {
    group: ApiGroup;
    path: string[];
    request: Request;
    authorization?: string;
    requestId?: string;
    timeoutMs?: number;
    /**
     * "total" (default): the timeout covers the whole request, body included.
     * "headers": the timeout covers only the wait for response headers, so a
     * stream or large download can continue after they arrive.
     */
    timeoutMode?: "total" | "headers";
    allowRedirect?: boolean;
};

const REQUEST_ID_PATTERN = /^[A-Za-z0-9._-]{1,128}$/;

let cachedAllowedRedirectOrigins: Set<string> | undefined;

function getAllowedRedirectOrigins(): Set<string> {
    if (cachedAllowedRedirectOrigins) {
        return cachedAllowedRedirectOrigins;
    }

    const origins = new Set<string>([getApiBaseUrl()]);

    const extra = process.env.REDIRECT_ALLOWED_ORIGINS ?? "";

    for (const value of extra.split(",")) {
        const trimmed = value.trim();

        if (!trimmed) {
            continue;
        }

        try {
            const parsed = new URL(trimmed);

            if (
                parsed.protocol === "https:" ||
                (parsed.protocol === "http:" &&
                    process.env.NODE_ENV !== "production")
            ) {
                origins.add(parsed.origin);
            }
        } catch {
            // Ignore malformed entries.
        }
    }

    cachedAllowedRedirectOrigins = origins;

    return origins;
}

function resolveRequestId(request: Request, requestId?: string): string {
    const candidate = requestId ?? request.headers.get("x-request-id")?.trim();

    return candidate && REQUEST_ID_PATTERN.test(candidate)
        ? candidate
        : randomUUID();
}

function isSafeRedirectLocation(location: string, request: Request): boolean {
    if (!location || /[\r\n]/.test(location)) {
        return false;
    }

    if (location.startsWith("/")) {
        return !location.startsWith("//") && !location.startsWith("/\\");
    }

    try {
        const parsed = new URL(location);

        if (parsed.username || parsed.password) {
            return false;
        }

        if (
            parsed.protocol !== "https:" &&
            !(
                parsed.protocol === "http:" &&
                process.env.NODE_ENV !== "production"
            )
        ) {
            return false;
        }

        if (parsed.origin === new URL(request.url).origin) {
            return true;
        }

        return getAllowedRedirectOrigins().has(parsed.origin);
    } catch {
        return false;
    }
}

function toUpstreamError(error: unknown, request: Request): ApiError {
    if (error instanceof ApiError) {
        return error;
    }

    if (error instanceof Error && error.name === "TimeoutError") {
        return new ApiError({
            message: "Upstream request timed out.",
            status: 504,
            code: "UPSTREAM_TIMEOUT",
            cause: error,
        });
    }

    // The "headers" timeout aborts with a TimeoutError reason, and fetch()
    // rejects with that reason, so it is handled above. A client disconnect
    // rejects with an AbortError and is handled here.
    if (request.signal.aborted) {
        return new ApiError({
            message: "Request was aborted by the client.",
            status: 499,
            code: "CLIENT_ABORTED",
            cause: error,
        });
    }

    return new ApiError({
        message: "Upstream request failed.",
        status: 502,
        code: "UPSTREAM_UNAVAILABLE",
        cause: error,
    });
}

export async function fetchUpstream({
    group,
    path,
    request,
    authorization,
    requestId,
    timeoutMs,
    timeoutMode = "total",
    allowRedirect = false,
}: FetchUpstreamOptions): Promise<Response> {
    let url: URL;

    try {
        url = buildBackendUrl(group, path, new URL(request.url).searchParams);
    } catch (error) {
        throw new ApiError({
            message: "Invalid upstream request.",
            status: 400,
            code: "INVALID_UPSTREAM_REQUEST",
            cause: error,
        });
    }

    const headers = buildUpstreamHeaders(request.headers, {
        authorization,
        requestId: resolveRequestId(request, requestId),
        // Only the ADMIN backend receives session cookies. PUBLIC never does.
        forwardAuthCookies: group === "ADMIN",
    });

    const { init, clearTimeout: clearHeadersTimeout } =
        buildUpstreamRequestInit({
            request,
            headers,
            timeoutMs,
            timeoutMode,
        });

    let response: Response;

    try {
        response = await fetch(url, init);
    } catch (error) {
        clearHeadersTimeout();
        throw toUpstreamError(error, request);
    }

    // Headers have arrived. In "headers" mode the body may now stream freely.
    clearHeadersTimeout();

    if (response.status >= 300 && response.status < 400 && response.status !== 304) {
        if (!allowRedirect) {
            await response.body?.cancel().catch(() => undefined);

            throw new ApiError({
                message: "Upstream returned an unexpected redirect.",
                status: 502,
                code: "UPSTREAM_REDIRECT",
            });
        }

        const location = response.headers.get("location")?.trim() ?? "";

        if (!isSafeRedirectLocation(location, request)) {
            await response.body?.cancel().catch(() => undefined);

            throw new ApiError({
                message: "Upstream returned an invalid redirect location.",
                status: 502,
                code: "UPSTREAM_INVALID_REDIRECT",
            });
        }
    }

    return response;
}