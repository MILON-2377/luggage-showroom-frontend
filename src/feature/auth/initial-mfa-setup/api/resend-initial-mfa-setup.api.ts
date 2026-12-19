
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type { ResendInitialMfaSetupRequest } from "../types/resend-initial-mfa-setup.types";

export function resendInitialMfaSetup(
  payload: ResendInitialMfaSetupRequest,
  signal?: AbortSignal,
): Promise<void> {
  return adminFetch<void>(ADMIN_ENDPOINTS.auth.resendInitialMfaSetup, {
    method: "POST",
    body: JSON.stringify(payload),
    signal,
  });
}
