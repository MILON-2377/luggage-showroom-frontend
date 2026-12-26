"use client";

import { useQuery } from "@tanstack/react-query";

import { isApiError } from "@/src/lib/api/errors/api-error";

import { getAuthMe } from "../api/auth-me.api";

export const authMeQueryKey = ["auth", "me"] as const;

export function useAuthMe(enabled = true) {
  return useQuery({
    queryKey: authMeQueryKey,
    queryFn: ({ signal }) => getAuthMe(signal),
    enabled,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: (failureCount, error) => {
      if (isApiError(error) && (error.status === 401 || error.status === 403)) {
        return false;
      }
      return failureCount < 1;
    },
  });
}