"use client";

import { useMutation, useQuery } from "@tanstack/react-query";

import { invitationApi } from "../api/invitation.api";
import type {
  AcceptInvitationRequest,
  AcceptInvitationResponse,
  ValidateInvitationRequest,
  ValidateInvitationResponse,
} from "../types/invitation.types";

export function useValidateInvitationMutation() {
  return useMutation<
    ValidateInvitationResponse,
    Error,
    ValidateInvitationRequest
  >({
    mutationFn: (payload) => invitationApi.validate(payload),
    retry: false,
  });
}

export function useValidateInvitationQuery(token: string | null) {
  return useQuery<ValidateInvitationResponse, Error>({
    queryKey: ["auth", "invitation", "validate", token],
    queryFn: () => invitationApi.validate({ token: token as string }),
    enabled: Boolean(token),
    retry: false,
    staleTime: 30_000,
    gcTime: 60_000,
  });
}

export function useAcceptInvitationMutation() {
  return useMutation<
    AcceptInvitationResponse,
    Error,
    AcceptInvitationRequest
  >({
    mutationFn: (payload) => invitationApi.accept(payload),
    retry: false,
  });
}
