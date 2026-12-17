import { ApiError } from "../errors/api-error";

const NETWORK_ERROR_STATUS = 503;
const NO_BODY_STATUSES = new Set([204, 205, 304]);
const REPLAYABLE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

type RefreshQueueEntry = {
  resolve: (ok: boolean) => void;
  reject: (error: unknown) => void;
};

let inflightClientRefresh: Promise<boolean> | null = null;
let waitingQueue: RefreshQueueEntry[] = [];
let sessionInvalidated = false;

function flushQueue(ok: boolean, error?: unknown): void {
  const queue = waitingQueue;
  waitingQueue = [];

  for (const entry of queue) {
    if (ok) {
      entry.resolve(true);
    } else if (error !== undefined) {
      entry.reject(error);
    } else {
      entry.resolve(false);
    }
  }
}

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

function getErrorMessage(payload: unknown, fallback: string): string {
  if (typeof payload === "string" && payload.trim()) {
    return payload.trim().slice(0, 500);
  }

  if (!isRecord(payload)) {
    return fallback;
  }

  for (const value of [payload.detail, payload.message, payload.error]) {
    if (typeof value === "string" && value.trim()) {
      return value;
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

function isAdminProxyRequest(input: RequestInfo | URL): boolean {
  const rawUrl =
    typeof input === "string"
      ? input
      : input instanceof URL
        ? input.pathname
        : input.url;

  if (!rawUrl) {
    return false;
  }

  try {
    const parsed = new URL(rawUrl, "http://localhost");
    return parsed.pathname.startsWith("/api/server/admin/");
  } catch {
    return rawUrl.startsWith("/api/server/admin/");
  }
}

function isAuthMeRequest(input: RequestInfo | URL): boolean {
  const rawUrl =
    typeof input === "string"
      ? input
      : input instanceof URL
        ? input.pathname
        : input.url;

  if (!rawUrl) {
    return false;
  }

  try {
    const parsed = new URL(rawUrl, "http://localhost");
    return parsed.pathname === "/api/server/admin/auth/me";
  } catch {
    return rawUrl.startsWith("/api/server/admin/auth/me");
  }
}

async function triggerSingleFlightRefresh(): Promise<boolean> {
  if (inflightClientRefresh) {
    return new Promise<boolean>((resolve, reject) => {
      waitingQueue.push({ resolve, reject });
    });
  }

  if (sessionInvalidated) {
    return false;
  }

  inflightClientRefresh = (async (): Promise<boolean> => {
    try {
      const response = await fetch("/api/server/admin/auth/me", {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        credentials: "same-origin",
        cache: "no-store",
      });

      const ok = response.ok;

      if (!ok && (response.status === 401 || response.status === 403)) {
        sessionInvalidated = true;
      } else if (ok) {
        sessionInvalidated = false;
      }

      flushQueue(ok);
      return ok;
    } catch (error) {
      flushQueue(false, error);
      return false;
    } finally {
      inflightClientRefresh = null;
    }
  })();

  return inflightClientRefresh;
}

export function resetClientAuthRefreshState(): void {
  sessionInvalidated = false;
}

export type BlobResponse = {
  blob: Blob;
  filename: string;
};

type InternalFetchInit = RequestInit & {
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

  let response: Response;

  try {
    response = await fetch(input, {
      ...init,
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
    REPLAYABLE_METHODS.has(method) &&
    isAdminProxyRequest(input) &&
    !isAuthMeRequest(input) &&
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

  if (response.ok && init.responseType === "blob") {
    const blob = await response.blob();
    const disposition = response.headers.get("content-disposition") ?? "";
    const match = /filename="?([^";]+)"?/i.exec(disposition);

    return {
      blob,
      filename: match?.[1]?.trim() || "download",
    } as T;
  }

  const payload = await parseResponseBody(response, method);

  if (!response.ok) {
    const errorPayload = isRecord(payload) ? payload : undefined;

    throw new ApiError({
      message: getErrorMessage(
        payload,
        response.statusText || "An unexpected API error occurred.",
      ),
      status: response.status,
      code:
        typeof errorPayload?.code === "string" ? errorPayload.code : undefined,
      details: errorPayload?.errors ?? payload,
    });
  }

  return payload as T;
}