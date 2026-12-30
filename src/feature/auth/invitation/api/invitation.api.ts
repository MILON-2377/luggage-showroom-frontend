import { adminFetch } from "@/src/lib/api/client/admin-fetch";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  AcceptInvitationRequest,
  AcceptInvitationResponse,
  ValidateInvitationRequest,
  ValidateInvitationResponse,
} from "../types/invitation.types";

export const invitationApi = {
  validate(
    payload: ValidateInvitationRequest,
  ): Promise<ValidateInvitationResponse> {
    return adminFetch<ValidateInvitationResponse>(
      ADMIN_ENDPOINTS.adminInvitation.validate,
      {
        method: "POST",
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  },

  accept(
    payload: AcceptInvitationRequest,
  ): Promise<AcceptInvitationResponse> {
    return adminFetch<AcceptInvitationResponse>(
      ADMIN_ENDPOINTS.adminInvitation.accept,
      {
        method: "POST",
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  },
};