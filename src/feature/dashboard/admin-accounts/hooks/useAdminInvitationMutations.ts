"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { adminAccountsApi } from "../api/admin-accounts.api";
import type {
  CreateInvitedAccountRequest,
  CreateInvitedAccountResponse,
  RevokeInvitedAccountRequest,
} from "../types/admin-accounts.types";

export interface RevokeInvitationVariables {
  adminUserId: string;
  payload: RevokeInvitedAccountRequest;
}

export function useInviteAdminAccountMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    CreateInvitedAccountResponse,
    Error,
    CreateInvitedAccountRequest
  >({
    mutationKey: [...queryKeys.admin.adminAccounts(), "invite"] as const,
    mutationFn: (payload) => adminAccountsApi.invite(payload),
    retry: false,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.admin.adminAccounts(),
      });
    },
  });
}

export function useResendInvitationMutation() {
  const queryClient = useQueryClient();

  return useMutation<CreateInvitedAccountResponse, Error, string>({
    mutationKey: [...queryKeys.admin.adminAccounts(), "resend-invite"] as const,
    mutationFn: (adminUserId) => adminAccountsApi.resendInvitation(adminUserId),
    retry: false,
    onSuccess: async (_, adminUserId) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.admin.adminAccounts(),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.admin.adminAccount(adminUserId),
        }),
      ]);
    },
  });
}

export function useRevokeInvitationMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, RevokeInvitationVariables>({
    mutationKey: [...queryKeys.admin.adminAccounts(), "revoke-invite"] as const,
    mutationFn: ({ adminUserId, payload }) =>
      adminAccountsApi.revokeInvitation(adminUserId, payload),
    retry: false,
    onSuccess: async (_, { adminUserId }) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.admin.adminAccounts(),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.admin.adminAccount(adminUserId),
        }),
      ]);
    },
  });
}
