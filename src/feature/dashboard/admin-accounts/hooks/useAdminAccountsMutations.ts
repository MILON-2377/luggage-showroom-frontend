"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { adminAccountsApi } from "../api/admin-accounts.api";
import type {
  AdminAccountDetailResponse,
  ChangeAdminRoleRequest,
  DisableAdminAccountRequest,
  RevokedSessionsResponse,
} from "../types/admin-accounts.types";

export interface DisableAdminAccountVariables {
  adminUserId: string;
  payload: DisableAdminAccountRequest;
}

export interface ChangeAdminAccountRoleVariables {
  adminUserId: string;
  payload: ChangeAdminRoleRequest;
}

export function useDisableAdminAccountMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, DisableAdminAccountVariables>({
    mutationKey: [...queryKeys.admin.adminAccounts(), "disable"] as const,
    mutationFn: ({ adminUserId, payload }) =>
      adminAccountsApi.disable(adminUserId, payload),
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

export function useEnableAdminAccountMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationKey: [...queryKeys.admin.adminAccounts(), "enable"] as const,
    mutationFn: (adminUserId) => adminAccountsApi.enable(adminUserId),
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

export function useChangeAdminAccountRoleMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    AdminAccountDetailResponse,
    Error,
    ChangeAdminAccountRoleVariables
  >({
    mutationKey: [...queryKeys.admin.adminAccounts(), "role"] as const,
    mutationFn: ({ adminUserId, payload }) =>
      adminAccountsApi.changeRole(adminUserId, payload),
    onSuccess: async (updatedAccount, { adminUserId }) => {
      queryClient.setQueryData(
        queryKeys.admin.adminAccount(adminUserId),
        updatedAccount,
      );
      await queryClient.invalidateQueries({
        queryKey: queryKeys.admin.adminAccounts(),
      });
    },
  });
}

export function useRevokeAdminAccountSessionsMutation() {
  const queryClient = useQueryClient();

  return useMutation<RevokedSessionsResponse, Error, string>({
    mutationKey: [...queryKeys.admin.adminAccounts(), "revoke-sessions"] as const,
    mutationFn: (adminUserId) => adminAccountsApi.revokeSessions(adminUserId),
    onSuccess: async (_, adminUserId) => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.admin.adminAccount(adminUserId),
      });
    },
  });
}

export function useResetAdminMfaMutation() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, { adminUserId: string; step_up: import("../../account-security/types/auth-security.types").StepUpProofRequest }>({
    mutationFn: ({ adminUserId, step_up }) => adminAccountsApi.resetMfa(adminUserId, step_up),
    onSuccess: async (_, { adminUserId }) => Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminAccounts() }),
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminAccount(adminUserId) }),
    ]),
  });
}

export function useDeleteAdminAccountMutation() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, { adminUserId: string; step_up: import("../../account-security/types/auth-security.types").StepUpProofRequest }>({
    mutationFn: ({ adminUserId, step_up }) => adminAccountsApi.delete(adminUserId, step_up),
    onSuccess: async (_, { adminUserId }) => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminAccounts() });
      queryClient.removeQueries({ queryKey: queryKeys.admin.adminAccount(adminUserId) });
    },
  });
}
