import { adminFetch } from "@/src/lib/api/client/admin-fetch";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    AddPasskeyRequest,
    AddPasskeyResponse,
    ChangePasswordRequest,
    ChangePasswordResponse,
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    PasskeyCredentialItem,
    PasskeyCredentialListResponse,
    RenamePasskeyRequest,
    ResetPasswordRequest,
    ResetPasswordResponse,
    RevokePasskeyRequest,
    RevokePasskeyResponse,
    StepUpOptionsRequest,
    StepUpOptionsResponse,
    StepUpRecoveryOptionsRequest,
    VerifyPasswordResetRequest,
    VerifyPasswordResetResponse,
} from "../types/auth-security.types";
import { PasskeyRegistrationOptionsResponse } from "@/src/feature/auth/initial-mfa-setup/types/passkey-registration.types";

export const authSecurityApi = {
    generateStepUpOptions(
        payload: StepUpOptionsRequest,
    ): Promise<StepUpOptionsResponse> {
        return adminFetch<StepUpOptionsResponse>(
            ADMIN_ENDPOINTS.auth.stepUpOptions,
            {
                method: "POST",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    generatePasswordResetStepUpOptions(
        payload: StepUpRecoveryOptionsRequest,
    ): Promise<StepUpOptionsResponse> {
        return adminFetch<StepUpOptionsResponse>(
            ADMIN_ENDPOINTS.auth.passwordResetStepUpOptions,
            {
                method: "POST",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    forgotPassword(
        payload: ForgotPasswordRequest,
    ): Promise<ForgotPasswordResponse> {
        return adminFetch<ForgotPasswordResponse>(
            ADMIN_ENDPOINTS.auth.forgotPassword,
            {
                method: "POST",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    verifyPasswordReset(
        payload: VerifyPasswordResetRequest,
    ): Promise<VerifyPasswordResetResponse> {
        return adminFetch<VerifyPasswordResetResponse>(
            ADMIN_ENDPOINTS.auth.passwordResetVerify,
            {
                method: "POST",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    resetPassword(
        payload: ResetPasswordRequest,
    ): Promise<ResetPasswordResponse> {
        return adminFetch<ResetPasswordResponse>(
            ADMIN_ENDPOINTS.auth.passwordResetConfirm,
            {
                method: "POST",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    changePassword(
        payload: ChangePasswordRequest,
    ): Promise<ChangePasswordResponse> {
        return adminFetch<ChangePasswordResponse>(
            ADMIN_ENDPOINTS.auth.passwordChange,
            {
                method: "POST",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    listPasskeys(): Promise<PasskeyCredentialListResponse> {
        return adminFetch<PasskeyCredentialListResponse>(
            ADMIN_ENDPOINTS.auth.passkeyList,
            {
                method: "GET",
                cache: "no-store",
            },
        );
    },

    generatePasskeyRegistrationOptions(): Promise<PasskeyRegistrationOptionsResponse> {
        return adminFetch<PasskeyRegistrationOptionsResponse>(
            ADMIN_ENDPOINTS.auth.passkeyAddOptions,
            {
                method: "POST",
                cache: "no-store",
            },
        );
    },

    addPasskey(payload: AddPasskeyRequest): Promise<AddPasskeyResponse> {
        return adminFetch<AddPasskeyResponse>(
            ADMIN_ENDPOINTS.auth.passkeyAddVerify,
            {
                method: "POST",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    renamePasskey(
        credentialId: string,
        payload: RenamePasskeyRequest,
    ): Promise<PasskeyCredentialItem> {
        return adminFetch<PasskeyCredentialItem>(
            ADMIN_ENDPOINTS.auth.passkeyRename(credentialId),
            {
                method: "PATCH",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    revokePasskey(
        credentialId: string,
        payload: RevokePasskeyRequest,
    ): Promise<RevokePasskeyResponse> {
        return adminFetch<RevokePasskeyResponse>(
            ADMIN_ENDPOINTS.auth.passkeyRevoke(credentialId),
            {
                method: "POST",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },
};