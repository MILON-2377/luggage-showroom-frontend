
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  PasskeyRegistrationOptionsRequest,
  PasskeyRegistrationOptionsResponse,
} from "../types/passkey-registration.types";

export function requestPasskeyRegistrationOptions(
  payload: PasskeyRegistrationOptionsRequest,
): Promise<PasskeyRegistrationOptionsResponse> {
  return adminFetch<PasskeyRegistrationOptionsResponse>(
    ADMIN_ENDPOINTS.auth.passkeyRegistrationOptions,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}
