"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { handleUnauthorized } from "@/src/lib/api/auth/handle-unauthorized";
import { queryKeys } from "@/src/lib/api/client/query-keys";

import { authSecurityApi } from "../api/auth-security.api";

export function useAdminSessions() {
  const queryClient = useQueryClient();
  const sessions = useQuery({
    queryKey: queryKeys.auth.sessions(),
    queryFn: () => authSecurityApi.listSessions(),
  });

  const revokeOne = useMutation({
    mutationFn: (input: { id: string; isCurrent: boolean }) => authSecurityApi.revokeSession(input.id),
    onSuccess: async (_result, input) => {
      if (input.isCurrent) {
        handleUnauthorized(queryClient, { clearServerSession: false });
        return;
      }
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.sessions() });
    },
  });

  const revokeOthers = useMutation({
    mutationFn: () => authSecurityApi.revokeOtherSessions(),
    onSuccess: async () => queryClient.invalidateQueries({ queryKey: queryKeys.auth.sessions() }),
  });

  const revokeAll = useMutation({
    mutationFn: () => authSecurityApi.revokeAllSessions(),
    onSuccess: () => handleUnauthorized(queryClient, { clearServerSession: false }),
  });

  return { sessions, revokeOne, revokeOthers, revokeAll };
}
