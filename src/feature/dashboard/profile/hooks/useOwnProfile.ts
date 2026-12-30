"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { authMeQueryKey } from "@/src/feature/auth/me/hooks/useAuthMe";
import { queryKeys } from "@/src/lib/api/client/query-keys";

import {
  deleteOwnAvatar,
  getOwnAvatar,
  getOwnProfile,
  setOwnAvatar,
  updateOwnProfile,
} from "../api/profile.api";
import type { UpdateOwnProfileRequest } from "../types/profile.types";

export function useOwnProfile() {
  return useQuery({
    queryKey: queryKeys.auth.ownProfile(),
    queryFn: ({ signal }) => getOwnProfile(signal),
  });
}

export function useOwnAvatar() {
  return useQuery({
    queryKey: queryKeys.auth.ownAvatar(),
    queryFn: ({ signal }) => getOwnAvatar(signal),
  });
}

export function useUpdateOwnProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateOwnProfileRequest) => updateOwnProfile(payload),
    onSuccess: (profile) => {
      queryClient.setQueryData(queryKeys.auth.ownProfile(), profile);
      queryClient.setQueryData(authMeQueryKey, (current: Record<string, unknown> | undefined) =>
        current ? { ...current, ...profile } : current,
      );
    },
  });
}

export function useSetOwnAvatar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (mediaAssetId: string) => setOwnAvatar(mediaAssetId),
    onSuccess: (avatar) => queryClient.setQueryData(queryKeys.auth.ownAvatar(), avatar),
  });
}

export function useDeleteOwnAvatar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteOwnAvatar,
    onSuccess: () => queryClient.setQueryData(queryKeys.auth.ownAvatar(), { media_asset_id: null, url: null }),
  });
}
