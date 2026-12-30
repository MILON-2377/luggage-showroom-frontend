import { NextResponse, type NextRequest } from "next/server";

import { API_CONFIG } from "@/src/config/api";
import { rotateAuthTokensOnce } from "@/src/lib/api/server/rotate-auth-tokens-once";

const LOGIN_PATH = "/login";

function mergeCookieHeader(
  currentHeader: string,
  setCookies: string[],
): string {
  const cookieMap = new Map<string, string>();

  for (const part of currentHeader.split(";")) {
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

    if (separatorIndex > 0) {
      cookieMap.set(
        cookie.slice(0, separatorIndex).trim(),
        cookie
          .slice(separatorIndex + 1)
          .split(";")[0]
          .trim(),
      );
    }
  }

  return [...cookieMap.entries()]
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
}

function redirectToLogin(request: NextRequest) {
  const response = NextResponse.redirect(new URL(LOGIN_PATH, request.url));

  for (const name of [
    API_CONFIG.AUTH.ACCESS_COOKIE,
    API_CONFIG.AUTH.REFRESH_COOKIE,
  ]) {
    response.cookies.set(name, "", {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });
  }

  response.headers.set("Cache-Control", "private, no-store");

  return response;
}


function serviceUnavailable(request: NextRequest) {
  const response = NextResponse.rewrite(
    new URL("/service-unavailable", request.url),
    { status: 503 },
  );

  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Retry-After", "5");

  return response;
}

export async function proxy(request: NextRequest) {
  const accessToken = request.cookies.get(API_CONFIG.AUTH.ACCESS_COOKIE)?.value;

  if (accessToken) {
    return NextResponse.next();
  }

  const refreshToken = request.cookies.get(API_CONFIG.AUTH.REFRESH_COOKIE)?.value;

  if (!refreshToken) {
    return redirectToLogin(request);
  }

  const outcome = await rotateAuthTokensOnce(refreshToken);
  console.info("[proxy] refresh outcome:", outcome.status);

  if (outcome.status === "invalid") {
    return redirectToLogin(request);
  }

  if (outcome.status === "unavailable") {
    return serviceUnavailable(request);
  }
  const requestHeaders = new Headers(request.headers);

  requestHeaders.set(
    "cookie",
    mergeCookieHeader(
      request.headers.get("cookie") ?? "",
      outcome.tokens.setCookies,
    ),
  );

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  for (const cookie of outcome.tokens.setCookies) {
    response.headers.append("set-cookie", cookie);
  }

  response.headers.set("Cache-Control", "private, no-store");

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
