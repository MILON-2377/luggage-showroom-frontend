// src/feature/auth/hooks/useLogout.ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { resetClientAuthRefreshState } from "@/src/lib/api/client/api-fetch";

import { logout } from "../api/logout.api";
import { authMeQueryKey } from "../../me/hooks/useAuthMe";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: () => logout(),
    retry: false,
    onSettled: () => {
      resetClientAuthRefreshState();
      queryClient.removeQueries({ queryKey: authMeQueryKey });
    },
  });
}