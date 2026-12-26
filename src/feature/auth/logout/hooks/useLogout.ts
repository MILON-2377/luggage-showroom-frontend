"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { resetClientAuthRefreshState } from "@/src/lib/api/client/api-fetch";
import { handleUnauthorized } from "@/src/lib/api/auth/handle-unauthorized";
import { isApiError } from "@/src/lib/api/errors/api-error";

import { logout } from "../api/logout.api";

type UseLogoutOptions = {
  redirectTo?: string;
};

export function useLogout(options?: UseLogoutOptions) {
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: () => logout(),
    retry: false,
    onSuccess: () => {
      resetClientAuthRefreshState();
      handleUnauthorized(queryClient, {
        redirectTo: options?.redirectTo ?? "/login",
        clearServerSession: false,
      });
    },
    onError: (error) => {
      if (isApiError(error) && (error.status === 401 || error.status === 403)) {
        resetClientAuthRefreshState();
        handleUnauthorized(queryClient, {
          redirectTo: options?.redirectTo ?? "/login",
          clearServerSession: false,
        });
      }
    },
  });
}