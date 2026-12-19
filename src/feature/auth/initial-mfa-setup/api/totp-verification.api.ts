
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  TotpVerificationRequest,
  TotpVerificationResponse,
} from "../types/totp-verification.types";

export function verifyTotp(
  payload: TotpVerificationRequest,
  signal?: AbortSignal,
): Promise<TotpVerificationResponse> {
  return adminFetch<TotpVerificationResponse>(
    ADMIN_ENDPOINTS.auth.totpVerify,
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}
