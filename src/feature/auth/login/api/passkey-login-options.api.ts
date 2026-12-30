
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  PasskeyLoginOptionsRequest,
  PasskeyLoginOptionsResponse,
} from "../types/admin-login.types";

export function getPasskeyLoginOptions(
  payload: PasskeyLoginOptionsRequest,
  signal?: AbortSignal,
): Promise<PasskeyLoginOptionsResponse> {
  return adminFetch<PasskeyLoginOptionsResponse>(
    ADMIN_ENDPOINTS.auth.passkeyLoginOptions,
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}
