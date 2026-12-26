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

function readRecord(value: unknown): Record<string, unknown> {
    return typeof value === "object" && value !== null
        ? (value as Record<string, unknown>)
        : {};
}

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
            const rawOptions =
                await authSecurityApi.generatePasskeyRegistrationOptions();
            const optionsRecord = readRecord(rawOptions);

            const registrationToken =
                typeof optionsRecord.registration_token === "string"
                    ? optionsRecord.registration_token
                    : typeof optionsRecord.challenge_token === "string"
                      ? optionsRecord.challenge_token
                      : "";

            const publicKeyOptions =
                typeof optionsRecord.public_key === "object" &&
                optionsRecord.public_key !== null
                    ? (optionsRecord.public_key as Record<string, unknown>)
                    : optionsRecord;

            const requiredProof =
                optionsRecord.required_proof === "step_up" ||
                optionsRecord.required_proof === "password_totp"
                    ? optionsRecord.required_proof
                    : undefined;

            const credential = await createPasskeyCredential(publicKeyOptions);

            let stepUp: AddPasskeyRequest["step_up"];
            if (requiredProof === "step_up") {
                stepUp = await verifySignedIn("add_passkey");
            }

            const payload: AddPasskeyRequest = {
                registration_token: registrationToken,
                credential,
                credential_name: input.credentialName?.trim() || undefined,
                step_up: stepUp,
                current_password:
                    requiredProof === "password_totp"
                        ? input.currentPassword
                        : undefined,
                totp_code:
                    requiredProof === "password_totp"
                        ? input.totpCode?.trim()
                        : undefined,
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