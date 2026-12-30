"use client";

import type { QueryClient } from "@tanstack/react-query";

let isRedirecting = false;
let pageshowListenerAttached = false;

function ensurePageshowReset(): void {
  if (typeof window === "undefined" || pageshowListenerAttached) {
    return;
  }

  window.addEventListener("pageshow", () => {
    isRedirecting = false;
  });
  pageshowListenerAttached = true;
}

function isSafeInternalPath(candidate: string): boolean {
  if (!candidate.startsWith("/") || candidate.startsWith("//") || candidate.includes("\\")) {
    return false;
  }

  try {
    const parsed = new URL(candidate, window.location.origin);
    return parsed.origin === window.location.origin;
  } catch {
    return false;
  }
}

function buildLoginUrl(redirectTo: string): string {
  if (redirectTo !== "/login") {
    return isSafeInternalPath(redirectTo) ? redirectTo : "/login";
  }

  const { pathname, search } = window.location;
  const currentPath = `${pathname}${search}`;

  if (currentPath.startsWith("/dashboard") && isSafeInternalPath(currentPath)) {
    return `/login?next=${encodeURIComponent(currentPath)}`;
  }

  return "/login";
}

export function handleUnauthorized(
  queryClient?: QueryClient,
  options?: {
    redirectTo?: string;
    clearServerSession?: boolean;
    logoutEndpoint?: string;
  },
): void {
  if (typeof window === "undefined") {
    return;
  }

  ensurePageshowReset();

  void queryClient?.cancelQueries();
  queryClient?.clear();

  if (window.location.pathname === "/login" || isRedirecting) {
    return;
  }

  isRedirecting = true;

  const shouldClearServer = options?.clearServerSession ?? true;
  const logoutEndpoint = options?.logoutEndpoint ?? "/api/server/admin/auth/logout";

  if (shouldClearServer) {
    void fetch(logoutEndpoint, {
      method: "POST",
      cache: "no-store",
      keepalive: true,
    }).catch(() => undefined);
  }

  window.location.replace(buildLoginUrl(options?.redirectTo ?? "/login"));
}