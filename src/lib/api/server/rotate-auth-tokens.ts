import { API_CONFIG } from "@/src/config/api";

import { getApiBaseUrl } from "./api-env";

// Refresh can take several seconds while the backend validates the session.
// Timing out early and replaying a rotating token can invalidate the session.
const REFRESH_TIMEOUT_MS = 15_000;
const MAX_TOKEN_LENGTH = 4096;
const TOKEN_PATTERN = /^[A-Za-z0-9\-._~+/]+=*$/;

export type RotatedAuthTokens = {
  accessToken: string;
  refreshToken: string | null;
  setCookies: string[];
};

export type RotateAuthTokensResult =
  | { status: "rotated"; tokens: RotatedAuthTokens }
  | { status: "invalid" }
  | { status: "unavailable" };

function trimSlashes(value: string): string {
  return value.replace(/^\/+|\/+$/g, "");
}

function buildRefreshUrl(): URL {
  const endpoint = [
    trimSlashes(API_CONFIG.API_PREFIX),
    trimSlashes(API_CONFIG.BACKEND.ADMIN),
    trimSlashes(API_CONFIG.AUTH.REFRESH_ENDPOINT),
  ]
    .filter(Boolean)
    .join("/");

  const url = new URL(getApiBaseUrl());
  url.pathname = `/${endpoint}`;

  return url;
}

function getCookieName(cookie: string): string {
  return cookie.slice(0, cookie.indexOf("=")).trim();
}

function getCookieValue(cookie: string): string {
  return cookie
    .slice(cookie.indexOf("=") + 1)
    .split(";")[0]
    .trim();
}

function isValidRotatedCookie(cookie: string, allowedNames: Set<string>): boolean {
  if (cookie.indexOf("=") <= 0) {
    return false;
  }

  const value = getCookieValue(cookie);

  return (
    allowedNames.has(getCookieName(cookie)) &&
    value.length > 0 &&
    value.length <= MAX_TOKEN_LENGTH &&
    TOKEN_PATTERN.test(value) &&
    /;\s*httponly(?:;|$)/i.test(cookie) &&
    /;\s*secure(?:;|$)/i.test(cookie) &&
    /;\s*path=\/(?:;|$)/i.test(cookie) &&
    !/;\s*domain=/i.test(cookie)
  );
}

function extractRotatedTokens(response: Response): RotatedAuthTokens | null {
  const getSetCookie = response.headers.getSetCookie;

  if (typeof getSetCookie !== "function") {
    return null;
  }

  const allowedNames = new Set<string>([
    API_CONFIG.AUTH.ACCESS_COOKIE,
    API_CONFIG.AUTH.REFRESH_COOKIE,
  ]);

  const rawCookies = getSetCookie.call(response.headers);

  const refreshWasSent = rawCookies.some(
    (cookie) => getCookieName(cookie) === API_CONFIG.AUTH.REFRESH_COOKIE,
  );

  const setCookies = rawCookies.filter((cookie) =>
    isValidRotatedCookie(cookie, allowedNames),
  );

  const accessCookie = setCookies.find(
    (cookie) => getCookieName(cookie) === API_CONFIG.AUTH.ACCESS_COOKIE,
  );
  const refreshCookie = setCookies.find(
    (cookie) => getCookieName(cookie) === API_CONFIG.AUTH.REFRESH_COOKIE,
  );

  if (!accessCookie) {
    return null;
  }

  // A refresh cookie that was sent but failed validation must not be
  // mistaken for an access-only (grace window) response.
  if (refreshWasSent && !refreshCookie) {
    return null;
  }

  return {
    accessToken: getCookieValue(accessCookie),
    refreshToken: refreshCookie ? getCookieValue(refreshCookie) : null,
    setCookies: refreshCookie ? [accessCookie, refreshCookie] : [accessCookie],
  };
}

export async function rotateAuthTokens(
  refreshToken: string,
): Promise<RotateAuthTokensResult> {
  if (
    !refreshToken ||
    refreshToken.length > MAX_TOKEN_LENGTH ||
    !TOKEN_PATTERN.test(refreshToken)
  ) {
    return { status: "invalid" };
  }

  let response: Response;

  try {
    response = await fetch(buildRefreshUrl(), {
      method: "POST",
      headers: {
        Accept: "application/json",
        Cookie: `${API_CONFIG.AUTH.REFRESH_COOKIE}=${refreshToken}`,
      },
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(REFRESH_TIMEOUT_MS),
    });
  } catch {
    return { status: "unavailable" };
  }

  await response.body?.cancel().catch(() => undefined);

  if (response.status === 401 || response.status === 403) {
    return { status: "invalid" };
  }

  if (response.status !== 204) {
    return { status: "unavailable" };
  }

  const tokens = extractRotatedTokens(response);

  return tokens ? { status: "rotated", tokens } : { status: "invalid" };
}
