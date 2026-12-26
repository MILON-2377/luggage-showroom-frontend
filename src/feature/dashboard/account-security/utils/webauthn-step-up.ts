import type { StepUpOptionsResponse } from "../types/auth-security.types";

function base64UrlToBuffer(value: string): ArrayBuffer {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(
        normalized.length + ((4 - (normalized.length % 4)) % 4),
        "=",
    );
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
    }

    return bytes.buffer;
}

function bufferToBase64Url(buffer: ArrayBuffer | null): string | null {
    if (!buffer) {
        return null;
    }

    const bytes = new Uint8Array(buffer);
    let binary = "";

    for (let i = 0; i < bytes.length; i += 1) {
        binary += String.fromCharCode(bytes[i]);
    }

    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

function toPublicKeyRequestOptions(
    raw: Record<string, unknown>,
): PublicKeyCredentialRequestOptions {
    const options = structuredClone(raw) as Record<string, unknown>;

    if (typeof options.challenge === "string") {
        options.challenge = base64UrlToBuffer(options.challenge);
    }

    if (Array.isArray(options.allowCredentials)) {
        options.allowCredentials = options.allowCredentials.map((cred) => {
            if (!cred || typeof cred !== "object") {
                return cred;
            }
            const item = { ...(cred as Record<string, unknown>) };
            if (typeof item.id === "string") {
                item.id = base64UrlToBuffer(item.id);
            }
            return item;
        });
    }

    return options as unknown as PublicKeyCredentialRequestOptions;
}

export async function requestStepUpCredential(
    options: StepUpOptionsResponse["public_key"],
): Promise<Record<string, unknown>> {
    if (
        typeof window === "undefined" ||
        typeof navigator === "undefined" ||
        !navigator.credentials
    ) {
        throw new Error("WebAuthn is not available in this browser context.");
    }

    const publicKey = toPublicKeyRequestOptions(options);
    const credential = (await navigator.credentials.get({
        publicKey,
    })) as PublicKeyCredential | null;

    if (!credential) {
        throw new Error("Passkey verification was cancelled.");
    }

    const assertion = credential.response as AuthenticatorAssertionResponse;

    return {
        id: credential.id,
        rawId: bufferToBase64Url(credential.rawId),
        type: credential.type,
        authenticatorAttachment: credential.authenticatorAttachment ?? null,
        response: {
            clientDataJSON: bufferToBase64Url(assertion.clientDataJSON),
            authenticatorData: bufferToBase64Url(assertion.authenticatorData),
            signature: bufferToBase64Url(assertion.signature),
            userHandle: bufferToBase64Url(assertion.userHandle),
        },
        clientExtensionResults: credential.getClientExtensionResults(),
    };
}