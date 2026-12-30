import "server-only";

const RESPONSE_HEADERS = [
  "content-type",
  "content-disposition",
  "content-language",
  "content-range",
  "accept-ranges",
  "etag",
  "last-modified",
  "vary",
  "retry-after",
  "www-authenticate",
  "x-request-id",
  "x-total-count",
] as const;

const NULL_BODY_STATUSES = new Set([204, 205, 304]);

type ForwardUpstreamResponseOptions = {
  upstream: Response;
  requestMethod: string;
  allowRedirect?: boolean;
};

type HeadersWithGetSetCookie = Headers & {
  getSetCookie?: () => string[];
};

function isRedirectStatus(status: number): boolean {
  return status >= 300 && status < 400 && status !== 304;
}

export function forwardUpstreamResponse({
  upstream,
  requestMethod,
  allowRedirect = false,
}: ForwardUpstreamResponseOptions): Response {
  if (upstream.status === 101) {
    void upstream.body?.cancel().catch(() => undefined);
    throw new Error("Protocol switching is not supported by this proxy.");
  }

  const headers = new Headers();

  if (allowRedirect && isRedirectStatus(upstream.status)) {
    void upstream.body?.cancel().catch(() => undefined);

    const location = upstream.headers.get("location");
    if (location) {
      headers.set("location", location);
    }

    const getSetCookie = (upstream.headers as HeadersWithGetSetCookie)
      .getSetCookie;

    if (typeof getSetCookie === "function") {
      for (const cookie of getSetCookie.call(upstream.headers)) {
        headers.append("set-cookie", cookie);
      }
    }

    headers.set("cache-control", "private, no-store");
    headers.set("x-content-type-options", "nosniff");

    return new Response(null, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers,
    });
  }

  for (const name of RESPONSE_HEADERS) {
    const value = upstream.headers.get(name);

    if (value !== null) {
      headers.set(name, value);
    }
  }

  const getSetCookie = (upstream.headers as HeadersWithGetSetCookie)
    .getSetCookie;

  if (typeof getSetCookie === "function") {
    for (const cookie of getSetCookie.call(upstream.headers)) {
      headers.append("set-cookie", cookie);
    }
  }

  headers.set("cache-control", "private, no-store");
  headers.set("x-content-type-options", "nosniff");

  const hasNoBody =
    requestMethod.toUpperCase() === "HEAD" ||
    NULL_BODY_STATUSES.has(upstream.status);

  if (hasNoBody) {
    void upstream.body?.cancel().catch(() => undefined);
  }

  return new Response(hasNoBody ? null : upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers,
  });
}