"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys"; 

import { authSecurityApi } from "../api/auth-security.api";
import type {
    ChangePasswordRequest,
    ChangePasswordResponse,
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    ResetPasswordRequest,
    ResetPasswordResponse,
    StepUpOptionsRequest,
    StepUpOptionsResponse,
    StepUpRecoveryOptionsRequest,
    VerifyPasswordResetRequest,
    VerifyPasswordResetResponse,
} from "../types/auth-security.types";

export function useStepUpOptionsMutation() {
    return useMutation<StepUpOptionsResponse, Error, StepUpOptionsRequest>({
        mutationKey: queryKeys.auth.stepUpOptions(),
        mutationFn: (payload) => authSecurityApi.generateStepUpOptions(payload),
    });
}

export function usePasswordResetStepUpOptionsMutation() {
    return useMutation<
        StepUpOptionsResponse,
        Error,
        StepUpRecoveryOptionsRequest
    >({
        mutationKey: queryKeys.auth.passwordResetStepUpOptions(),
        mutationFn: (payload) =>
            authSecurityApi.generatePasswordResetStepUpOptions(payload),
    });
}

export function useForgotPasswordMutation() {
    return useMutation<ForgotPasswordResponse, Error, ForgotPasswordRequest>({
        mutationKey: queryKeys.auth.passwordReset(),
        mutationFn: (payload) => authSecurityApi.forgotPassword(payload),
    });
}

export function useVerifyPasswordResetMutation() {
    return useMutation<
        VerifyPasswordResetResponse,
        Error,
        VerifyPasswordResetRequest
    >({
        mutationKey: queryKeys.auth.passwordResetVerify(),
        mutationFn: (payload) => authSecurityApi.verifyPasswordReset(payload),
    });
}

export function useResetPasswordMutation() {
    const queryClient = useQueryClient();

    return useMutation<ResetPasswordResponse, Error, ResetPasswordRequest>({
        mutationKey: [...queryKeys.auth.passwordReset(), "confirm"] as const,
        mutationFn: (payload) => authSecurityApi.resetPassword(payload),
        onSuccess: async () => {
            queryClient.removeQueries({ queryKey: queryKeys.auth.me() });
            await queryClient.invalidateQueries({ queryKey: queryKeys.auth.all });
        },
    });
}

export function useChangePasswordMutation() {
    const queryClient = useQueryClient();

    return useMutation<ChangePasswordResponse, Error, ChangePasswordRequest>({
        mutationKey: queryKeys.auth.passwordChange(),
        mutationFn: (payload) => authSecurityApi.changePassword(payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me() });
        },
    });
}