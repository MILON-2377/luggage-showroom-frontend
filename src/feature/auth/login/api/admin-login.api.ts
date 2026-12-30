
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  AdminLoginRequest,
  AdminLoginResponse,
} from "../types/admin-login.types";

export function adminLogin(
  payload: AdminLoginRequest,
  signal?: AbortSignal,
): Promise<AdminLoginResponse> {
  return adminFetch<AdminLoginResponse>(ADMIN_ENDPOINTS.auth.login, {
    method: "POST",
    body: JSON.stringify(payload),
    signal,
  });
}
