import "server-only";

import { ApiError, isApiError } from "../errors/api-error";
import { assertSameOrigin } from "./assert-same-origin";
import type { ApiGroup } from "./build-backend-url";
import { fetchAuthenticatedUpstream } from "./fetch-authenticated-upstream";
import { fetchUpstream } from "./fetch-upstream";
import { forwardUpstreamResponse } from "./forward-upstream-response";

type ProxyContext = {
  params: Promise<{
    path?: string[];
  }>;
};

type TimeoutMode = "total" | "headers";

type CreateProxyHandlerOptions = {
  allowRedirect?: boolean | ((path: string[]) => boolean);
  /**
   * Upstream timeout in milliseconds, or a function that resolves it from the
   * upstream path. When it resolves to undefined, the fetchUpstream default applies.
   */
  timeoutMs?: number | ((path: string[]) => number | undefined);
  /**
   * "total" (default): the timeout covers the whole request, body included.
   * "headers": the timeout covers only the wait for response headers, so
   * streams (SSE) and large downloads can continue after they arrive.
   */
  timeoutMode?: TimeoutMode | ((path: string[]) => TimeoutMode | undefined);
};

const ERROR_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
} as const;

function toErrorResponse(error: unknown): Response {
  if (error instanceof Error && error.name === "AbortError") {
    return new Response(null, {
      status: 499,
      headers: ERROR_HEADERS,
    });
  }

  const apiError = isApiError(error)
    ? error
    : new ApiError({
      message: "Unable to communicate with the backend service.",
      status: 502,
      code: "UPSTREAM_UNAVAILABLE",
      cause: error,
    });

  if (apiError.isServerError) {
    console.error("[proxy]", {
      code: apiError.code,
      status: apiError.status,
      cause: apiError.cause,
    });
  }

  return Response.json(
    {
      success: false,
      error: {
        code: apiError.code ?? "PROXY_ERROR",
        message: apiError.isClientError
          ? apiError.message
          : "Unable to communicate with the backend service.",
        details: null,
      },
    },
    {
      status: apiError.status,
      headers: ERROR_HEADERS,
    },
  );
}

function resolveAllowRedirect(
  option: CreateProxyHandlerOptions["allowRedirect"],
  path: string[],
): boolean {
  if (typeof option === "function") {
    return option(path);
  }
  return Boolean(option);
}

function resolveTimeoutMs(
  option: CreateProxyHandlerOptions["timeoutMs"],
  path: string[],
): number | undefined {
  if (typeof option === "function") {
    return option(path);
  }
  return option;
}

function resolveTimeoutMode(
  option: CreateProxyHandlerOptions["timeoutMode"],
  path: string[],
): TimeoutMode | undefined {
  if (typeof option === "function") {
    return option(path);
  }
  return option;
}

export function createProxyHandler(
  group: ApiGroup,
  options?: CreateProxyHandlerOptions,
) {
  return async (
    request: Request,
    context: ProxyContext,
  ): Promise<Response> => {
    try {
      // Blocks cross-site POST, PUT, PATCH and DELETE before anything is forwarded.
      assertSameOrigin(request);

      const { path = [] } = await context.params;
      const allowRedirect = resolveAllowRedirect(options?.allowRedirect, path);
      const timeoutMs = resolveTimeoutMs(options?.timeoutMs, path);
      const timeoutMode = resolveTimeoutMode(options?.timeoutMode, path);

      const upstream =
        group === "ADMIN"
          ? await fetchAuthenticatedUpstream({
            path,
            request,
            timeoutMs,
            timeoutMode,
            allowRedirect,
          })
          : await fetchUpstream({
            group,
            path,
            request,
            timeoutMs,
            timeoutMode,
            allowRedirect,
          });

      return forwardUpstreamResponse({
        upstream,
        requestMethod: request.method,
        allowRedirect,
      });
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}