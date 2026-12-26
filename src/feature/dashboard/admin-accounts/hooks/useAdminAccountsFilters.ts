"use client";

import { useCallback, useState } from "react";

import type { ListAdminAccountsParams } from "../api/admin-accounts.api";
import type { AdminUserStatus } from "../types/admin-accounts.types";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;

export function useAdminAccountsFilters(initial?: ListAdminAccountsParams) {
  const [status, setStatus] = useState<AdminUserStatus | undefined>(
    initial?.status,
  );
  const [role, setRole] = useState<string>(initial?.role ?? "");
  const [q, setQ] = useState<string>(initial?.q ?? "");
  const [page, setPage] = useState<number>(initial?.page ?? DEFAULT_PAGE);
  const [pageSize, setPageSize] = useState<number>(
    initial?.page_size ?? DEFAULT_PAGE_SIZE,
  );

  const params: ListAdminAccountsParams = {
    status,
    role: role.trim() || undefined,
    q: q.trim() || undefined,
    page,
    page_size: pageSize,
  };

  const updateStatus = useCallback((nextStatus: AdminUserStatus | undefined) => {
    setStatus(nextStatus);
    setPage(DEFAULT_PAGE);
  }, []);

  const updateRole = useCallback((nextRole: string) => {
    setRole(nextRole);
    setPage(DEFAULT_PAGE);
  }, []);

  const updateQuery = useCallback((nextQuery: string) => {
    setQ(nextQuery);
    setPage(DEFAULT_PAGE);
  }, []);

  const updatePageSize = useCallback((nextPageSize: number) => {
    setPageSize(nextPageSize);
    setPage(DEFAULT_PAGE);
  }, []);

  const resetFilters = useCallback(() => {
    setStatus(undefined);
    setRole("");
    setQ("");
    setPage(DEFAULT_PAGE);
    setPageSize(DEFAULT_PAGE_SIZE);
  }, []);

  return {
    status,
    role,
    q,
    page,
    pageSize,
    params,
    setPage,
    updateStatus,
    updateRole,
    updateQuery,
    updatePageSize,
    resetFilters,
  };
}