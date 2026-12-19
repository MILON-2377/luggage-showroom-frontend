
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  PasskeyRegistrationVerificationRequest,
  PasskeyRegistrationVerificationResponse,
} from "../types/passkey-registration.types";

export function verifyPasskeyRegistration(
  payload: PasskeyRegistrationVerificationRequest,
): Promise<PasskeyRegistrationVerificationResponse> {
  return adminFetch<PasskeyRegistrationVerificationResponse>(
    ADMIN_ENDPOINTS.auth.passkeyRegistrationVerify,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}
