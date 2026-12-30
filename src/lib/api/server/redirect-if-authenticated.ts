import "server-only";

import { redirect } from "next/navigation";

import { getAdminSessionStatus } from "./get-admin-session";

const DEFAULT_DESTINATION = "/dashboard";

function resolveDestination(next: string | undefined): string {
  if (!next || next.includes("\\") || /[\u0000-\u001f\u007f]/.test(next)) {
    return DEFAULT_DESTINATION;
  }

  try {
    const parsed = new URL(next, "http://localhost");

    const isDashboardPath =
      parsed.origin === "http://localhost" &&
      (parsed.pathname === "/dashboard" ||
        parsed.pathname.startsWith("/dashboard/"));

    return isDashboardPath
      ? `${parsed.pathname}${parsed.search}`
      : DEFAULT_DESTINATION;
  } catch {
    return DEFAULT_DESTINATION;
  }
}

/**
 * Redirects to the dashboard only when the backend confirms a valid session.
 * "unauthenticated" and "unavailable" both fall through, so the login form
 * stays reachable while the backend is slow or down.
 */
export async function redirectIfAuthenticated(next?: string): Promise<void> {
  const status = await getAdminSessionStatus();

  if (status === "authenticated") {
    redirect(resolveDestination(next));
  }
}