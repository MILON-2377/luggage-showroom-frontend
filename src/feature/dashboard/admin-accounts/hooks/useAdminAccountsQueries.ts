"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import {
  adminAccountsApi,
  type ListAdminAccountsParams,
} from "../api/admin-accounts.api";
import type {
  AdminAccountDetailResponse,
  AdminAccountListResponse,
  AdminRolesResponse,
} from "../types/admin-accounts.types";

export function useAdminAccountsListQuery(params?: ListAdminAccountsParams) {
  const normalizedParams = params
    ? {
        status: params.status,
        role: params.role,
        q: params.q,
        page: params.page,
        page_size: params.page_size,
      }
    : undefined;

  return useQuery<AdminAccountListResponse, Error>({
    queryKey: queryKeys.admin.adminAccountList(normalizedParams),
    queryFn: () => adminAccountsApi.list(normalizedParams),
  });
}

export function useAdminRolesQuery() {
  return useQuery<AdminRolesResponse, Error>({
    queryKey: queryKeys.admin.adminRoles(),
    queryFn: () => adminAccountsApi.roles(),
  });
}

export function useAdminAccountDetailQuery(adminUserId: string | null) {
  return useQuery<AdminAccountDetailResponse, Error>({
    queryKey: queryKeys.admin.adminAccount(adminUserId ?? ""),
    queryFn: () => adminAccountsApi.get(adminUserId as string),
    enabled: Boolean(adminUserId),
  });
}
