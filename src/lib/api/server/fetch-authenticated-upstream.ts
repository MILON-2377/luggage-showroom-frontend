import "server-only";

import { isMfaEnrollmentPath } from "../auth/is-mfa-enrollment-path";
import { fetchUpstream } from "./fetch-upstream";
import { getAccessToken } from "./get-access-token";
import { refreshAuthSession } from "./refresh-auth-session";

type FetchAuthenticatedUpstreamOptions = {
  path: string[];
  request: Request;
  requestId?: string;
  timeoutMs?: number;
  /**
   * "total" (default): the timeout covers the whole request, body included.
   * "headers": the timeout covers only the wait for response headers.
   */
  timeoutMode?: "total" | "headers";
  allowRedirect?: boolean;
};

const REPLAYABLE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
const BODYLESS_METHODS = new Set(["GET", "HEAD"]);
const NULL_BODY_STATUSES = new Set([204, 205, 304]);

function isAuthLogoutRequest(method: string, path: string[]): boolean {
  return (
    method === "POST" &&
    path.length === 2 &&
    path[0] === "auth" &&
    path[1] === "logout"
  );
}

function isAuthRefreshRequest(method: string, path: string[]): boolean {
  return method === "POST" && path.length === 2 && path[0] === "auth" && path[1] === "refresh";
}

async function discard(response: Response): Promise<void> {
  await response.body?.cancel().catch(() => undefined);
}

async function readRequestBodyBuffer(
  request: Request,
): Promise<ArrayBuffer | null> {
  const method = request.method.toUpperCase();
  if (BODYLESS_METHODS.has(method) || request.body === null) {
    return null;
  }

  const buffer = await request.arrayBuffer();
  return buffer.byteLength > 0 ? buffer : null;
}

function createRequestWithRotatedCookies(
  request: Request,
  setCookies: string[],
  bodyBuffer?: ArrayBuffer | null,
): Request {
  const headers = new Headers(request.headers);
  const cookieMap = new Map<string, string>();

  for (const part of (headers.get("cookie") ?? "").split(";")) {
    const separatorIndex = part.indexOf("=");

    if (separatorIndex > 0) {
      cookieMap.set(
        part.slice(0, separatorIndex).trim(),
        part.slice(separatorIndex + 1).trim(),
      );
    }
  }

  for (const cookie of setCookies) {
    const separatorIndex = cookie.indexOf("=");

    if (separatorIndex <= 0) {
      continue;
    }

    const name = cookie.slice(0, separatorIndex).trim();
    const value = cookie
      .slice(separatorIndex + 1)
      .split(";")[0]
      .trim();

    if (!value) {
      cookieMap.delete(name);
      continue;
    }

    cookieMap.set(name, value);
  }

  headers.set(
    "cookie",
    [...cookieMap.entries()]
      .map(([name, value]) => `${name}=${value}`)
      .join("; "),
  );

  const method = request.method.toUpperCase();
  const hasBody = !BODYLESS_METHODS.has(method);
  const body = hasBody
    ? bodyBuffer !== undefined
      ? bodyBuffer
        ? bodyBuffer.slice(0)
        : null
      : request.body
    : null;

  return new Request(request.url, {
    method,
    headers,
    body,
    redirect: request.redirect,
    signal: request.signal,
    ...(body instanceof ReadableStream ? { duplex: "half" } : {}),
  } as RequestInit);
}

function attachSetCookies(
  response: Response,
  setCookies: string[],
): Response {
  const headers = new Headers();

  for (const [name, value] of response.headers.entries()) {
    if (name.toLowerCase() !== "set-cookie") {
      headers.append(name, value);
    }
  }

  const getSetCookie = response.headers.getSetCookie;

  if (typeof getSetCookie === "function") {
    for (const cookie of getSetCookie.call(response.headers)) {
      headers.append("set-cookie", cookie);
    }
  }

  for (const cookie of setCookies) {
    headers.append("set-cookie", cookie);
  }

  const hasNullBody = NULL_BODY_STATUSES.has(response.status);

  if (hasNullBody) {
    void discard(response);
  }

  return new Response(hasNullBody ? null : response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export async function fetchAuthenticatedUpstream({
  path,
  request,
  requestId,
  timeoutMs,
  timeoutMode,
  allowRedirect = false,
}: FetchAuthenticatedUpstreamOptions): Promise<Response> {
  const method = request.method.toUpperCase();
  const bypassRefresh =
    isAuthLogoutRequest(method, path) ||
    isAuthRefreshRequest(method, path) ||
    (method === "POST" && isMfaEnrollmentPath(path.join("/")));

  const accessToken = bypassRefresh ? null : await getAccessToken();
  let refreshedBeforeRequest = false;
  let refreshedCookies: string[] = [];
  let cachedBody: ArrayBuffer | null | undefined;

  let requestToForward = request;

  if (!bypassRefresh && !accessToken) {
    const refreshResult = await refreshAuthSession();
    refreshedBeforeRequest = true;

    if (refreshResult) {
      cachedBody = await readRequestBodyBuffer(request);
      refreshedCookies = refreshResult.setCookies;

      requestToForward = createRequestWithRotatedCookies(
        request,
        refreshedCookies,
        cachedBody,
      );
    }
  }

  const upstream = await fetchUpstream({
    group: "ADMIN",
    path,
    request: requestToForward,
    requestId,
    timeoutMs,
    timeoutMode,
    allowRedirect,
  });

  if (
    bypassRefresh ||
    upstream.status !== 401 ||
    refreshedBeforeRequest ||
    !REPLAYABLE_METHODS.has(method) ||
    request.signal.aborted
  ) {
    return refreshedCookies.length > 0
      ? attachSetCookies(upstream, refreshedCookies)
      : upstream;
  }

  const refreshResult = await refreshAuthSession();

  if (!refreshResult || request.signal.aborted) {
    return upstream;
  }

  await discard(upstream);

  if (cachedBody === undefined && !request.bodyUsed) {
    cachedBody = await readRequestBodyBuffer(request);
  }

  const retryRequest = createRequestWithRotatedCookies(
    request,
    refreshResult.setCookies,
    cachedBody,
  );

  const retriedResponse = await fetchUpstream({
    group: "ADMIN",
    path,
    request: retryRequest,
    requestId,
    timeoutMs,
    timeoutMode,
    allowRedirect,
  });

  return attachSetCookies(
    retriedResponse,
    refreshResult.setCookies,
  );
}
