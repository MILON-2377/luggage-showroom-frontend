"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { authSecurityApi } from "../api/auth-security.api";
import type {
    AddPasskeyRequest,
    RenamePasskeyRequest,
    RevokePasskeyRequest,
} from "../types/auth-security.types";
import { createPasskeyCredential } from "../utils/webauthn-passkey";
import { useStepUpVerification } from "./useStepUpVerification";

export function usePasskeysQuery() {
    return useQuery({
        queryKey: queryKeys.auth.passkeyList(),
        queryFn: () => authSecurityApi.listPasskeys(),
    });
}

export function useAddPasskeyMutation() {
    const queryClient = useQueryClient();
    const { verifySignedIn } = useStepUpVerification();

    return useMutation({
        mutationFn: async (input: {
            credentialName?: string;
            currentPassword?: string;
            totpCode?: string;
        }) => {
            const options = await authSecurityApi.generatePasskeyRegistrationOptions();
            if (options.registration_token.length < 32 || options.registration_token.length > 512) {
                throw new Error("The passkey registration token is invalid or expired. Start again.");
            }
            const requiredProof = options.required_proof;
            if (requiredProof !== "step_up" && requiredProof !== "password_totp") {
                throw new Error("The server returned an unsupported passkey proof method.");
            }
            if (input.credentialName && (input.credentialName.trim().length < 1 || input.credentialName.trim().length > 100)) {
                throw new Error("Passkey name must be between 1 and 100 characters.");
            }
            if (requiredProof === "password_totp" && (!input.currentPassword || !input.totpCode?.trim())) {
                throw new Error("Enter your current password and six-digit authenticator code to continue.");
            }
            if (requiredProof === "password_totp" && !/^\d{6}$/.test(input.totpCode!.trim())) {
                throw new Error("Authenticator code must contain six digits.");
            }

            const credential = await createPasskeyCredential(options.public_key);

            let stepUp: AddPasskeyRequest["step_up"];
            if (requiredProof === "step_up") {
                stepUp = await verifySignedIn("add_passkey");
            }

            const payload: AddPasskeyRequest = {
                registration_token: options.registration_token,
                credential,
                credential_name: input.credentialName?.trim() || undefined,
                ...(requiredProof === "step_up" ? { step_up: stepUp! } : {
                    current_password: input.currentPassword!,
                    totp_code: input.totpCode!.trim(),
                }),
            };

            return authSecurityApi.addPasskey(payload);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: queryKeys.auth.passkeys(),
            });
        },
    });
}

export function useRenamePasskeyMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (input: {
            credentialId: string;
            payload: RenamePasskeyRequest;
        }) => authSecurityApi.renamePasskey(input.credentialId, input.payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: queryKeys.auth.passkeys(),
            });
        },
    });
}

export function useRevokePasskeyMutation() {
    const queryClient = useQueryClient();
    const { verifySignedIn } = useStepUpVerification();

    return useMutation({
        mutationFn: async (credentialId: string) => {
            const stepUp = await verifySignedIn("revoke_passkey");
            const payload: RevokePasskeyRequest = { step_up: stepUp };
            return authSecurityApi.revokePasskey(credentialId, payload);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: queryKeys.auth.passkeys(),
            });
        },
    });
}
