import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  InitialMfaSetupRequest,
  InitialMfaSetupResponse,
} from "../types/initial-mfa-setup.types";

export function initialMfaSetup(
  payload: InitialMfaSetupRequest,
  signal?: AbortSignal,
): Promise<InitialMfaSetupResponse> {
  return adminFetch<InitialMfaSetupResponse>(
    ADMIN_ENDPOINTS.auth.initialMfaSetup,
    {
      method: "POST",
      body: JSON.stringify(payload),
      signal,
    },
  );
}