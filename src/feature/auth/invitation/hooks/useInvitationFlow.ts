"use client";

import { useMutation } from "@tanstack/react-query";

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
  });
}

export function useAcceptInvitationMutation() {
  return useMutation<
    AcceptInvitationResponse,
    Error,
    AcceptInvitationRequest
  >({
    mutationFn: (payload) => invitationApi.accept(payload),
  });
}