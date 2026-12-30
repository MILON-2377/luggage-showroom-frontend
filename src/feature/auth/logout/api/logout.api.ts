
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

export function logout(signal?: AbortSignal): Promise<void> {
  return adminFetch<void>(ADMIN_ENDPOINTS.auth.logout, {
    method: "POST",
    signal,
  });
}
