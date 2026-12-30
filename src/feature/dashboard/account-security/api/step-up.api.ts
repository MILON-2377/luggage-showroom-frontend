import { adminFetch } from "@/src/lib/api/client/admin-fetch";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type { StepUpAction } from "../types/auth-security.types";

export interface StepUpOptionsRequest {
  action: Exclude<StepUpAction, "reset_password">;
}

export interface StepUpRecoveryOptionsRequest {
  recovery_token: string;
}

export interface StepUpOptionsResponse {
  challenge_token: string;
  public_key: Record<string, unknown>;
  expires_at: string;
}

export const stepUpApi = {
  getSignedInOptions(
    payload: StepUpOptionsRequest,
  ): Promise<StepUpOptionsResponse> {
    return adminFetch<StepUpOptionsResponse>(
      ADMIN_ENDPOINTS.auth.stepUpOptions,
      {
        method: "POST",
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  },

  getRecoveryOptions(
    payload: StepUpRecoveryOptionsRequest,
  ): Promise<StepUpOptionsResponse> {
    return adminFetch<StepUpOptionsResponse>(
      ADMIN_ENDPOINTS.auth.passwordResetStepUpOptions,
      {
        method: "POST",
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  },
};