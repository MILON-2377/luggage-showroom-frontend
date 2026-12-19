import "server-only";

import { ApiError } from "../errors/api-error";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

let cachedSiteOrigin: string | undefined;

function resolveSiteOrigin(): string {
  const value = process.env.SITE_ORIGIN?.trim();

  if (!value) {
    throw new Error("SITE_ORIGIN environment variable is required.");
  }

  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error("SITE_ORIGIN must be a valid URL.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("SITE_ORIGIN must use the http or https protocol.");
  }

  if (url.username || url.password) {
    throw new Error("SITE_ORIGIN must not contain credentials.");
  }

  if (url.search || url.hash || url.pathname !== "/") {
    throw new Error("SITE_ORIGIN must be an origin without path, query or hash.");
  }

  if (process.env.NODE_ENV === "production" && url.protocol !== "https:") {
    throw new Error("SITE_ORIGIN must use HTTPS in production.");
  }

  return url.origin;
}

function getSiteOrigin(): string {
  cachedSiteOrigin ??= resolveSiteOrigin();
  return cachedSiteOrigin;
}

function forbidden(): ApiError {
  return new ApiError({
    message: "Cross-origin request blocked.",
    status: 403,
    code: "CROSS_ORIGIN_FORBIDDEN",
  });
}

/**
 * Rejects state-changing requests that did not come from this site.
 * Safe methods (GET, HEAD, OPTIONS) are not checked.
 *
 * Browsers always send an Origin header on same-origin POST, PUT, PATCH and
 * DELETE requests. If it is missing, the request is only accepted when the
 * browser reports Sec-Fetch-Site: same-origin.
 */
export function assertSameOrigin(request: Request): void {
  const method = request.method.toUpperCase();

  if (SAFE_METHODS.has(method)) {
    return;
  }

  const origin = request.headers.get("origin");

  if (origin !== null) {
    if (origin === getSiteOrigin()) {
      return;
    }

    throw forbidden();
  }

  if (request.headers.get("sec-fetch-site") === "same-origin") {
    return;
  }

  throw forbidden();
}