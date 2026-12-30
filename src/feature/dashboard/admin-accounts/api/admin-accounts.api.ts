import { adminFetch } from "@/src/lib/api/client/admin-fetch";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  AdminAccountDetailResponse,
  AdminAccountListResponse,
  AdminRolesResponse,
  AdminUserStatus,
  ChangeAdminRoleRequest,
  CreateInvitedAccountRequest,
  CreateInvitedAccountResponse,
  DisableAdminAccountRequest,
  RevokedSessionsResponse,
  RevokeInvitedAccountRequest,
  StepUpProofRequest,
} from "../types/admin-accounts.types";

export interface ListAdminAccountsParams {
  status?: AdminUserStatus;
  role?: string;
  q?: string;
  page?: number;
  page_size?: number;
}

function buildListAdminAccountsPath(params?: ListAdminAccountsParams): string {
  const base = ADMIN_ENDPOINTS.adminAccounts.list;
  if (!params) {
    return base;
  }

  const searchParams = new URLSearchParams();
  if (params.status) {
    searchParams.set("status", params.status);
  }

  const role = params.role?.trim();
  if (role) {
    searchParams.set("role", role);
  }

  const queryText = params.q?.trim();
  if (queryText) {
    searchParams.set("q", queryText);
  }

  if (params.page !== undefined) {
    searchParams.set("page", String(params.page));
  }
  if (params.page_size !== undefined) {
    searchParams.set("page_size", String(params.page_size));
  }

  const query = searchParams.toString();
  return query ? `${base}?${query}` : base;
}

export const adminAccountsApi = {
  roles(): Promise<AdminRolesResponse> {
    return adminFetch<AdminRolesResponse>(ADMIN_ENDPOINTS.adminRoles.list, {
      method: "GET",
      cache: "no-store",
    });
  },

  list(params?: ListAdminAccountsParams): Promise<AdminAccountListResponse> {
    return adminFetch<AdminAccountListResponse>(
      buildListAdminAccountsPath(params),
      {
        method: "GET",
        cache: "no-store",
      },
    );
  },

  get(adminUserId: string): Promise<AdminAccountDetailResponse> {
    return adminFetch<AdminAccountDetailResponse>(
      ADMIN_ENDPOINTS.adminAccounts.detail(adminUserId),
      {
        method: "GET",
        cache: "no-store",
      },
    );
  },

  disable(
    adminUserId: string,
    payload: DisableAdminAccountRequest,
  ): Promise<void> {
    return adminFetch<void>(
      ADMIN_ENDPOINTS.adminAccounts.disable(adminUserId),
      {
        method: "POST",
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  },

  enable(adminUserId: string): Promise<void> {
    return adminFetch<void>(
      ADMIN_ENDPOINTS.adminAccounts.enable(adminUserId),
      {
        method: "POST",
        cache: "no-store",
      },
    );
  },

  changeRole(
    adminUserId: string,
    payload: ChangeAdminRoleRequest,
  ): Promise<AdminAccountDetailResponse> {
    return adminFetch<AdminAccountDetailResponse>(
      ADMIN_ENDPOINTS.adminAccounts.changeRole(adminUserId),
      {
        method: "PUT",
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  },

  revokeSessions(adminUserId: string): Promise<RevokedSessionsResponse> {
    return adminFetch<RevokedSessionsResponse>(
      ADMIN_ENDPOINTS.adminAccounts.revokeSessions(adminUserId),
      {
        method: "POST",
        cache: "no-store",
      },
    );
  },

  resetMfa(adminUserId: string, step_up: StepUpProofRequest): Promise<void> {
    return adminFetch<void>(ADMIN_ENDPOINTS.adminAccounts.resetMfa(adminUserId), { method: "POST", body: JSON.stringify({ step_up }), cache: "no-store" });
  },
  delete(adminUserId: string, step_up: StepUpProofRequest): Promise<void> {
    return adminFetch<void>(ADMIN_ENDPOINTS.adminAccounts.delete(adminUserId), { method: "POST", body: JSON.stringify({ step_up }), cache: "no-store" });
  },

  invite(
    payload: CreateInvitedAccountRequest,
  ): Promise<CreateInvitedAccountResponse> {
    return adminFetch<CreateInvitedAccountResponse>(
      ADMIN_ENDPOINTS.adminAccounts.invite,
      {
        method: "POST",
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  },

  resendInvitation(
    adminUserId: string,
  ): Promise<CreateInvitedAccountResponse> {
    return adminFetch<CreateInvitedAccountResponse>(
      ADMIN_ENDPOINTS.adminAccounts.resendInvitation(adminUserId),
      {
        method: "POST",
        cache: "no-store",
      },
    );
  },

  revokeInvitation(
    adminUserId: string,
    payload: RevokeInvitedAccountRequest,
  ): Promise<void> {
    return adminFetch<void>(
      ADMIN_ENDPOINTS.adminAccounts.revokeInvitation(adminUserId),
      {
        method: "POST",
        body: JSON.stringify(payload),
        cache: "no-store",
      },
    );
  },
};
