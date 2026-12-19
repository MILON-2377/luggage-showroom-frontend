
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  MfaVerificationResponse,
  PasskeyLoginVerificationRequest,
} from "../types/admin-login.types";

export function verifyPasskeyLogin(
  payload: PasskeyLoginVerificationRequest,
  signal?: AbortSignal,
): Promise<MfaVerificationResponse> {
  return adminFetch<MfaVerificationResponse>(
    ADMIN_ENDPOINTS.auth.passkeyLoginVerify,
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}
