
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  MfaVerificationResponse,
  RecoveryCodeLoginVerificationRequest,
} from "../types/admin-login.types";

export function verifyRecoveryCodeLogin(
  payload: RecoveryCodeLoginVerificationRequest,
  signal?: AbortSignal,
): Promise<MfaVerificationResponse> {
  return adminFetch<MfaVerificationResponse>(
    ADMIN_ENDPOINTS.auth.recoveryCodeLoginVerify,
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}
