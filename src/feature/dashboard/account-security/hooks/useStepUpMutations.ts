"use client";

import { useMutation } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import {
  stepUpApi,
  type StepUpOptionsRequest,
  type StepUpOptionsResponse,
  type StepUpRecoveryOptionsRequest,
} from "../api/step-up.api";

export function useStepUpOptionsMutation() {
  return useMutation<StepUpOptionsResponse, Error, StepUpOptionsRequest>({
    mutationKey: [...queryKeys.auth.stepUp(), "options"] as const,
    mutationFn: (payload) => stepUpApi.getSignedInOptions(payload),
  });
}

export function useRecoveryStepUpOptionsMutation() {
  return useMutation<
    StepUpOptionsResponse,
    Error,
    StepUpRecoveryOptionsRequest
  >({
    mutationKey: [...queryKeys.auth.passwordResetStepUpOptions(), "mutation"] as const,
    mutationFn: (payload) => stepUpApi.getRecoveryOptions(payload),
  });
}