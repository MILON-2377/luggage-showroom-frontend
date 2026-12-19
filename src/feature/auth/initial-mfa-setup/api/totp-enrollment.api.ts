
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  TotpEnrollmentRequest,
  TotpEnrollmentResponse,
} from "../types/totp-enrollment.types";

export function enrollTotp(
  payload: TotpEnrollmentRequest,
  signal?: AbortSignal,
): Promise<TotpEnrollmentResponse> {
  return adminFetch<TotpEnrollmentResponse>(
    ADMIN_ENDPOINTS.auth.totpEnroll,
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}
