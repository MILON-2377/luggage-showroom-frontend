
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  MfaVerificationResponse,
  TotpLoginVerificationRequest,
} from "../types/admin-login.types";

export function verifyTotpLogin(
  payload: TotpLoginVerificationRequest,
  signal?: AbortSignal,
): Promise<MfaVerificationResponse> {
  return adminFetch<MfaVerificationResponse>(
    ADMIN_ENDPOINTS.auth.totpLoginVerify,
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}
