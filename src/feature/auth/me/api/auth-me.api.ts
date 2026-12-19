
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type { AuthUser } from "../types/auth-me.types";

export function getAuthMe(signal?: AbortSignal): Promise<AuthUser> {
  return adminFetch<AuthUser>(ADMIN_ENDPOINTS.auth.me, {
    method: "GET",
    signal,
  });
}
