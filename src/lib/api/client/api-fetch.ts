import { API_CONFIG } from "@/src/config/api";
import { ADMIN_ENDPOINTS } from "./endpoints";

import { isMfaEnrollmentPath } from "../auth/is-mfa-enrollment-path";
import { ApiError } from "../errors/api-error";

const NETWORK_ERROR_STATUS = 503;
const NO_BODY_STATUSES = new Set([204, 205, 304]);
const CLIENT_REFRESH_TIMEOUT_MS = 10_000;

const ADMIN_PROXY_ROOT = API_CONFIG.PROXY.ADMIN.replace(/\/+$/, "");
const ADMIN_PROXY_PREFIX = `${ADMIN_PROXY_ROOT}/`;
const AUTH_REFRESH_PATH = `${ADMIN_PROXY_ROOT}/${ADMIN_ENDPOINTS.auth.refresh}`;
const SESSION_INVALIDATED_EVENT = "bagguage:auth-session-invalidated";

let inflightClientRefresh: Promise<boolean> | null = null;
let sessionInvalidated = false;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAbortError(error: unknown): boolean {
  return (
    (error instanceof DOMException || error instanceof Error) &&
    error.name === "AbortError"
  );
}

function isJsonContentType(contentType: string): boolean {
  const normalized = contentType.toLowerCase();

  return (
    normalized.includes("application/json") || normalized.includes("+json")
  );
}

function isBodyInitLike(body: unknown): body is BodyInit {
  return (
    typeof body === "string" ||
    body instanceof Blob ||
    body instanceof ArrayBuffer ||
    ArrayBuffer.isView(body) ||
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    body instanceof ReadableStream
  );
}

type ApiErrorEnvelope = {
  code?: unknown;
  message?: unknown;
  details?: unknown;
  request_id?: unknown;
};

function getErrorEnvelope(payload: unknown): ApiErrorEnvelope | undefined {
  if (!isRecord(payload) || !isRecord(payload.error)) {
    return undefined;
  }

  return payload.error;
}

function getErrorMessage(payload: unknown, fallback: string): string {
  if (typeof payload === "string" && payload.trim()) {
    return payload.trim().slice(0, 500);
  }

  if (!isRecord(payload)) {
    return fallback;
  }

  const envelope = getErrorEnvelope(payload);

  if (typeof envelope?.message === "string" && envelope.message.trim()) {
    return envelope.message;
  }

  for (const value of [payload.detail, payload.message, payload.error]) {
    if (typeof value === "string" && value.trim()) {
      return value;
    }
  }

  return fallback;
}

function parseContentDispositionFilename(disposition: string): string {
  const fallback = "download";

  if (!disposition) {
    return fallback;
  }

  const encodedMatch = /filename\*\s*=\s*UTF-8''([^;]+)/i.exec(disposition);

  if (encodedMatch?.[1]) {
    try {
      const decoded = decodeURIComponent(encodedMatch[1].trim());
      const safe = decoded.replace(/[\\/]/g, "_").trim();

      if (safe) {
        return safe;
      }
    } catch {
      // Fall through to the plain filename parameter.
    }
  }

  const plainMatch = /filename\s*=\s*(?:"([^"]+)"|([^;]+))/i.exec(disposition);
  const plain = (plainMatch?.[1] ?? plainMatch?.[2])?.trim();

  if (plain) {
    const safe = plain.replace(/[\\/]/g, "_").trim();

    if (safe) {
      return safe;
    }
  }

  return fallback;
}

async function parseResponseBody(
  response: Response,
  method: string,
): Promise<unknown> {
  if (method === "HEAD" || NO_BODY_STATUSES.has(response.status)) {
    return undefined;
  }

  let text: string;

  try {
    text = await response.text();
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }

    return undefined;
  }

  if (!text.trim()) {
    return undefined;
  }

  if (isJsonContentType(response.headers.get("content-type") ?? "")) {
    try {
      return JSON.parse(text);
    } catch {
      return response.ok ? undefined : text;
    }
  }

  return text;
}

function extractRequestPathname(input: RequestInfo | URL): string | null {
  if (input instanceof URL) {
    return input.pathname;
  }

  const rawUrl = typeof input === "string" ? input : input.url;

  if (!rawUrl) {
    return null;
  }

  // Reject protocol-relative URLs (//host/path) so they are never treated as same-origin paths.
  if (rawUrl.startsWith("/") && !rawUrl.startsWith("//")) {
    const queryOrHashIndex = rawUrl.search(/[?#]/);
    return queryOrHashIndex === -1
      ? rawUrl
      : rawUrl.slice(0, queryOrHashIndex);
  }

  try {
    const parsed = new URL(rawUrl);

    if (
      typeof window !== "undefined" &&
      parsed.origin !== window.location.origin
    ) {
      return null;
    }

    return parsed.pathname;
  } catch {
    return null;
  }
}

function isEligibleAuthenticatedRequest(input: RequestInfo | URL): boolean {
  const pathname = extractRequestPathname(input);
  if (!pathname || !pathname.startsWith(ADMIN_PROXY_PREFIX)) return false;
  const authPath = pathname.slice(ADMIN_PROXY_PREFIX.length);
  if (isMfaEnrollmentPath(authPath)) return false;
  return ![
    "auth/refresh",
    "auth/login",
    "auth/logout",
    "auth/forgot-password",
    "auth/password-reset/verify",
    "auth/password-reset/confirm",
    "auth/invitation/validate",
    "auth/invitation/accept",
  ].some((path) => authPath === path || authPath.startsWith(`${path}/`));
}

function notifySessionInvalidated(): void {
  sessionInvalidated = true;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SESSION_INVALIDATED_EVENT));
  }
}

function triggerSingleFlightRefresh(): Promise<boolean> {
  if (inflightClientRefresh) {
    return inflightClientRefresh;
  }

  if (sessionInvalidated) {
    return Promise.resolve(false);
  }

  const refreshPromise = (async (): Promise<boolean> => {
    try {
      const response = await fetch(AUTH_REFRESH_PATH, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        credentials: "same-origin",
        cache: "no-store",
        signal: AbortSignal.timeout(CLIENT_REFRESH_TIMEOUT_MS),
      });

      await response.body?.cancel().catch(() => undefined);

      const succeeded = response.status === 204;
      if (succeeded) {
        sessionInvalidated = false;
      } else {
        notifySessionInvalidated();
      }
      return succeeded;
    } catch {
      notifySessionInvalidated();
      return false;
    } finally {
      inflightClientRefresh = null;
    }
  })();

  inflightClientRefresh = refreshPromise;

  return refreshPromise;
}

export function resetClientAuthRefreshState(): void {
  sessionInvalidated = false;
}

export type BlobResponse = {
  blob: Blob;
  filename: string;
};

type InternalFetchInit = Omit<RequestInit, "body"> & {
  body?: BodyInit | Record<string, unknown> | null;
  responseType?: "json" | "blob";
  __retriedAfterRefresh?: boolean;
};

export async function apiFetch<T>(
  input: RequestInfo | URL,
  init: InternalFetchInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  const method = (init.method ?? "GET").toUpperCase();

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  let body: BodyInit | null | undefined = undefined;

  if (init.body !== undefined && init.body !== null) {
    if (isBodyInitLike(init.body)) {
      body = init.body;
      if (typeof init.body === "string" && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
      }
    } else {
      body = JSON.stringify(init.body);
      if (!headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
      }
    }
  }

  let response: Response;

  try {
    response = await fetch(input, {
      ...init,
      method,
      body,
      headers,
      credentials: "same-origin",
      cache: init.cache ?? "no-store",
    });
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }

    throw new ApiError({
      message: "Unable to connect to the server.",
      status: NETWORK_ERROR_STATUS,
      code: "NETWORK_ERROR",
      cause: error,
    });
  }

  if (
    response.status === 401 &&
    !init.__retriedAfterRefresh &&
    isEligibleAuthenticatedRequest(input) &&
    !(body instanceof ReadableStream) &&
    !init.signal?.aborted
  ) {
    await response.body?.cancel().catch(() => undefined);

    const refreshed = await triggerSingleFlightRefresh();

    if (refreshed && !init.signal?.aborted) {
      return apiFetch<T>(input, {
        ...init,
        __retriedAfterRefresh: true,
      });
    }
  }

  if (response.status === 401 && init.__retriedAfterRefresh) {
    notifySessionInvalidated();
  }

  if (response.ok && init.responseType === "blob") {
    const blob = await response.blob();
    const disposition = response.headers.get("content-disposition") ?? "";

    return {
      blob,
      filename: parseContentDispositionFilename(disposition),
    } as T;
  }

  const payload = await parseResponseBody(response, method);

  if (!response.ok) {
    const errorPayload = isRecord(payload) ? payload : undefined;
    const envelope = getErrorEnvelope(payload);

    const code =
      typeof envelope?.code === "string"
        ? envelope.code
        : typeof errorPayload?.code === "string"
          ? errorPayload.code
          : undefined;
    const requestId = typeof errorPayload?.request_id === "string"
      ? errorPayload.request_id
      : typeof envelope?.request_id === "string"
        ? envelope.request_id
        : undefined;

    throw new ApiError({
      message: getErrorMessage(
        payload,
        response.statusText || "An unexpected API error occurred.",
      ),
      status: response.status,
      code,
      details: envelope ? envelope.details : (errorPayload?.details ?? errorPayload?.errors ?? payload),
      requestId,
    });
  }

  return payload as T;
}
