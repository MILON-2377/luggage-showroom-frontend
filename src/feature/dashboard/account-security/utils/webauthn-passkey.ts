export interface SerializedPublicKeyCredential {
    id: string;
    rawId: string;
    type: PublicKeyCredentialType;
    authenticatorAttachment?: string | null;
    response: {
        clientDataJSON: string;
        attestationObject: string;
        transports?: string[];
    };
    clientExtensionResults: AuthenticationExtensionsClientOutputs;
}

function base64UrlToBufferSource(base64Url: string): ArrayBuffer {
    const padded = base64Url
        .replace(/-/g, "+")
        .replace(/_/g, "/")
        .padEnd(Math.ceil(base64Url.length / 4) * 4, "=");
    const binary = atob(padded);
    const bytes = new Uint8Array(new ArrayBuffer(binary.length));
    for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
}

function bytesToBase64Url(buffer: ArrayBuffer): string {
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

function toPublicKeyCreationOptions(
    options: Record<string, unknown>,
): PublicKeyCredentialCreationOptions {
    const source =
        typeof options.publicKey === "object" && options.publicKey !== null
            ? (options.publicKey as Record<string, unknown>)
            : options;

    const challenge = source.challenge;
    if (typeof challenge !== "string") {
        throw new Error("Invalid passkey registration options: missing challenge.");
    }

    const user = source.user as Record<string, unknown> | undefined;
    if (!user || typeof user.id !== "string") {
        throw new Error("Invalid passkey registration options: missing user id.");
    }

    const excludeCredentials = Array.isArray(source.excludeCredentials)
        ? source.excludeCredentials.map((item): PublicKeyCredentialDescriptor => {
              const entry = item as Record<string, unknown>;
              return {
                  ...(entry as Omit<PublicKeyCredentialDescriptor, "id">),
                  id:
                      typeof entry.id === "string"
                          ? base64UrlToBufferSource(entry.id)
                          : (entry.id as BufferSource),
              };
          })
        : undefined;

    return {
        ...(source as unknown as PublicKeyCredentialCreationOptions),
        challenge: base64UrlToBufferSource(challenge),
        user: {
            ...(user as unknown as PublicKeyCredentialUserEntity),
            id: base64UrlToBufferSource(user.id),
        },
        excludeCredentials,
    };
}

export async function createPasskeyCredential(
    options: Record<string, unknown>,
): Promise<Record<string, unknown>> {
    if (
        typeof window === "undefined" ||
        typeof navigator === "undefined" ||
        !navigator.credentials?.create
    ) {
        throw new Error("Passkey registration is not supported in this browser.");
    }

    const publicKey = toPublicKeyCreationOptions(options);
    const credential = (await navigator.credentials.create({
        publicKey,
    })) as PublicKeyCredential | null;

    if (!credential) {
        throw new Error("Passkey registration was cancelled.");
    }

    const response = credential.response as AuthenticatorAttestationResponse;
    const transports =
        typeof response.getTransports === "function"
            ? response.getTransports()
            : undefined;

    const serialized: SerializedPublicKeyCredential = {
        id: credential.id,
        rawId: bytesToBase64Url(credential.rawId),
        type: credential.type as PublicKeyCredentialType,
        authenticatorAttachment: credential.authenticatorAttachment,
        response: {
            clientDataJSON: bytesToBase64Url(response.clientDataJSON),
            attestationObject: bytesToBase64Url(response.attestationObject),
            transports,
        },
        clientExtensionResults: credential.getClientExtensionResults(),
    };

    return serialized as unknown as Record<string, unknown>;
}