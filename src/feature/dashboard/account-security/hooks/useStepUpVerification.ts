"use client";

import { useCallback, useState } from "react";

import type {
  StepUpAction,
  StepUpProofRequest,
} from "../types/auth-security.types";
import {
  useRecoveryStepUpOptionsMutation,
  useStepUpOptionsMutation,
} from "./useStepUpMutations";

type SignedInStepUpAction = Exclude<StepUpAction, "reset_password">;

function bufferToBase64Url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64UrlToBuffer(value: string): ArrayBuffer {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "=",
  );
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function buildPublicKeyRequestOptions(
  raw: Record<string, unknown>,
): PublicKeyCredentialRequestOptions {
  const challenge =
    typeof raw.challenge === "string"
      ? base64UrlToBuffer(raw.challenge)
      : (raw.challenge as ArrayBuffer);

  const allowCredentials = Array.isArray(raw.allowCredentials)
    ? raw.allowCredentials.map((item) => {
        const entry = item as Record<string, unknown>;
        return {
          ...(entry as Omit<PublicKeyCredentialDescriptor, "id">),
          id:
            typeof entry.id === "string"
              ? base64UrlToBuffer(entry.id)
              : (entry.id as ArrayBuffer),
        };
      })
    : undefined;

  return {
    ...(raw as Omit<
      PublicKeyCredentialRequestOptions,
      "challenge" | "allowCredentials"
    >),
    challenge,
    allowCredentials,
  };
}

function serializeAssertionCredential(
  credential: PublicKeyCredential,
): Record<string, unknown> {
  const response = credential.response as AuthenticatorAssertionResponse;

  return {
    id: credential.id,
    rawId: bufferToBase64Url(credential.rawId),
    type: credential.type,
    authenticatorAttachment: credential.authenticatorAttachment ?? null,
    clientExtensionResults: credential.getClientExtensionResults(),
    response: {
      clientDataJSON: bufferToBase64Url(response.clientDataJSON),
      authenticatorData: bufferToBase64Url(response.authenticatorData),
      signature: bufferToBase64Url(response.signature),
      userHandle: response.userHandle
        ? bufferToBase64Url(response.userHandle)
        : null,
    },
  };
}

async function promptPasskeyAssertion(
  publicKey: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  if (
    typeof window === "undefined" ||
    !navigator.credentials ||
    typeof navigator.credentials.get !== "function"
  ) {
    throw new Error("WebAuthn passkey verification is not supported here.");
  }

  const assertion = (await navigator.credentials.get({
    publicKey: buildPublicKeyRequestOptions(publicKey),
  })) as PublicKeyCredential | null;

  if (!assertion) {
    throw new Error("Passkey verification was cancelled.");
  }

  return serializeAssertionCredential(assertion);
}

export function useStepUpVerification() {
  const signedInOptions = useStepUpOptionsMutation();
  const recoveryOptions = useRecoveryStepUpOptionsMutation();

  const [isPrompting, setIsPrompting] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const verifySignedIn = useCallback(
    async (action: SignedInStepUpAction): Promise<StepUpProofRequest> => {
      setError(null);
      setIsPrompting(true);

      try {
        const options = await signedInOptions.mutateAsync({ action });
        const credential = await promptPasskeyAssertion(options.public_key);

        return {
          challenge_token: options.challenge_token,
          credential,
        };
      } catch (err) {
        const normalized =
          err instanceof Error
            ? err
            : new Error("Step-up verification failed.");
        setError(normalized);
        throw normalized;
      } finally {
        setIsPrompting(false);
      }
    },
    [signedInOptions],
  );

  const verifyForRecovery = useCallback(
    async (recoveryToken: string): Promise<StepUpProofRequest> => {
      setError(null);
      setIsPrompting(true);

      try {
        const options = await recoveryOptions.mutateAsync({
          recovery_token: recoveryToken,
        });
        const credential = await promptPasskeyAssertion(options.public_key);

        return {
          challenge_token: options.challenge_token,
          credential,
        };
      } catch (err) {
        const normalized =
          err instanceof Error
            ? err
            : new Error("Recovery step-up verification failed.");
        setError(normalized);
        throw normalized;
      } finally {
        setIsPrompting(false);
      }
    },
    [recoveryOptions],
  );

  const reset = useCallback(() => {
    setError(null);
    signedInOptions.reset();
    recoveryOptions.reset();
  }, [signedInOptions, recoveryOptions]);

  return {
    verifySignedIn,
    verifyForRecovery,
    isPending:
      signedInOptions.isPending || recoveryOptions.isPending || isPrompting,
    error: error ?? signedInOptions.error ?? recoveryOptions.error ?? null,
    reset,
  };
}