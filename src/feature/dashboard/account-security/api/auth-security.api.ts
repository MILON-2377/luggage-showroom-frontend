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
    RegenerateRecoveryCodesRequest,
    RegenerateRecoveryCodesResponse,
    AdminSessionListResponse,
    RevokeSessionsResponse,
    StepUpOptionsRequest,
    StepUpOptionsResponse,
    StepUpRecoveryOptionsRequest,
    VerifyPasswordResetRequest,
    VerifyPasswordResetResponse,
    PasskeyRegistrationOptionsResponse,
    TotpReplacementOptionsResponse,
    TotpReplacementVerifyRequest,
    MessageResponse,
    AuditLogParams,
    AuditLogResponse,
} from "../types/auth-security.types";

export const authSecurityApi = {
    regenerateRecoveryCodes(payload: RegenerateRecoveryCodesRequest): Promise<RegenerateRecoveryCodesResponse> {
        return adminFetch<RegenerateRecoveryCodesResponse>(ADMIN_ENDPOINTS.auth.recoveryCodesRegenerate, {
            method: "POST",
            body: { step_up: payload.step_up },
            cache: "no-store",
        });
    },

    listSessions(): Promise<AdminSessionListResponse> {
        return adminFetch<AdminSessionListResponse>(ADMIN_ENDPOINTS.auth.sessions, { method: "GET", cache: "no-store" });
    },

    revokeSession(sessionId: string): Promise<void> {
        return adminFetch<void>(ADMIN_ENDPOINTS.auth.session(sessionId), { method: "DELETE" });
    },

    revokeOtherSessions(): Promise<RevokeSessionsResponse> {
        return adminFetch<RevokeSessionsResponse>(ADMIN_ENDPOINTS.auth.revokeOtherSessions, { method: "POST" });
    },

    revokeAllSessions(): Promise<RevokeSessionsResponse> {
        return adminFetch<RevokeSessionsResponse>(ADMIN_ENDPOINTS.auth.revokeAllSessions, { method: "POST" });
    },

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

    verifyResetPasswordToken(payload: VerifyPasswordResetRequest): Promise<VerifyPasswordResetResponse> {
        return adminFetch<VerifyPasswordResetResponse>(ADMIN_ENDPOINTS.auth.resetPasswordVerify, {
            method: "POST", body: JSON.stringify(payload), cache: "no-store",
        });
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

    getTotpReplacementOptions(): Promise<TotpReplacementOptionsResponse> {
        return adminFetch<TotpReplacementOptionsResponse>(ADMIN_ENDPOINTS.auth.totpReplacementOptions, { method: "POST", cache: "no-store" });
    },
    verifyTotpReplacement(payload: TotpReplacementVerifyRequest): Promise<MessageResponse> {
        return adminFetch<MessageResponse>(ADMIN_ENDPOINTS.auth.totpReplacementVerify, { method: "POST", body: JSON.stringify(payload), cache: "no-store" });
    },
    revokeTotp(payload: { step_up: import("../types/auth-security.types").StepUpProofRequest }): Promise<MessageResponse> {
        return adminFetch<MessageResponse>(ADMIN_ENDPOINTS.auth.totpRevoke, { method: "POST", body: JSON.stringify(payload), cache: "no-store" });
    },
    auditLogs(params: AuditLogParams = {}): Promise<AuditLogResponse> {
        const query = new URLSearchParams();
        for (const key of ["actor_admin_user_id", "target_admin_user_id", "action"] as const) {
            const value = params[key]?.trim();
            if (value) query.set(key, value);
        }
        query.set("limit", String(params.limit ?? 50));
        query.set("offset", String(params.offset ?? 0));
        return adminFetch<AuditLogResponse>(`${ADMIN_ENDPOINTS.auth.auditLogs}?${query}`, { method: "GET", cache: "no-store" });
    },
};
