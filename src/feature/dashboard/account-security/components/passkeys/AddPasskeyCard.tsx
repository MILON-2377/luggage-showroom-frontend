"use client";

import { useRef, useState } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";

import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/src/components/ui/alert";
import { Button } from "@/src/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";

import { useAddPasskeyMutation } from "../../hooks/usePasskeys";

const MAX_CREDENTIAL_NAME_LENGTH = 100;

function getPasskeyErrorMessage(error: unknown): string {
    if (error instanceof DOMException) {
        if (error.name === "NotAllowedError") {
            return "Passkey prompt was cancelled or timed out. Try again when ready.";
        }
        if (error.name === "InvalidStateError") {
            return "This device or security key already has a passkey registered for this account.";
        }
        if (error.name === "SecurityError") {
            return "Passkeys require a secure HTTPS or localhost origin.";
        }
        if (error.name === "NotSupportedError") {
            return "This browser or device does not support passkeys.";
        }
    }

    if (error instanceof Error && error.message) {
        return error.message;
    }

    return "Unable to register your passkey. Please try again.";
}

export function AddPasskeyCard() {
    const [credentialName, setCredentialName] = useState("");
    const [currentPassword, setCurrentPassword] = useState("");
    const [totpCode, setTotpCode] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const submittingRef = useRef(false);
    const { mutateAsync, isPending } = useAddPasskeyMutation();

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (submittingRef.current || isPending) return;

        setErrorMessage("");
        setSuccessMessage("");

        if (
            typeof window === "undefined" ||
            typeof window.PublicKeyCredential === "undefined" ||
            !navigator.credentials?.create
        ) {
            setErrorMessage("Your browser or device does not support passkeys.");
            return;
        }

        submittingRef.current = true;

        const trimmedName = credentialName.trim() || undefined;
        try {
            await mutateAsync({ credentialName: trimmedName, currentPassword, totpCode });
            setCredentialName("");
            setCurrentPassword("");
            setTotpCode("");
            setSuccessMessage("Passkey registered and added to your account.");
        } catch (error) {
            setErrorMessage(getPasskeyErrorMessage(error));
        } finally {
            submittingRef.current = false;
        }
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <KeyRound className="size-5 text-primary" />
                    <CardTitle>Add a Passkey</CardTitle>
                </div>
                <CardDescription>
                    Register a new passkey using your phone fingerprint, laptop biometrics,
                    screen lock, Google Password Manager, or a hardware security key.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="dashboard-passkey-name">
                            Passkey name{" "}
                            <span className="text-muted-foreground">(optional)</span>
                        </Label>
                        <Input
                            id="dashboard-passkey-name"
                            value={credentialName}
                            onChange={(event) => setCredentialName(event.target.value)}
                            placeholder="e.g. MacBook Touch ID, Pixel Fingerprint"
                            maxLength={MAX_CREDENTIAL_NAME_LENGTH}
                            disabled={isPending}
                        />
                    </div>

                    <details className="rounded-md border border-border p-3">
                        <summary className="cursor-pointer text-sm font-medium">Password and authenticator proof (if requested)</summary>
                        <p className="mt-2 text-xs text-muted-foreground">Only sent when the server requires password and TOTP proof. Values stay in this form and are cleared after success.</p>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            <div className="space-y-1"><Label htmlFor="passkey-current-password">Current password</Label><Input id="passkey-current-password" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} disabled={isPending} /></div>
                            <div className="space-y-1"><Label htmlFor="passkey-totp-code">6 digit authenticator code</Label><Input id="passkey-totp-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={totpCode} onChange={(event) => setTotpCode(event.target.value.replace(/\D/g, ""))} disabled={isPending} /></div>
                        </div>
                    </details>

                    <Alert>
                        <ShieldCheck className="size-4" />
                        <AlertTitle>Native device prompt</AlertTitle>
                        <AlertDescription>
                            Clicking Create Passkey opens your browser&apos;s built-in passkey
                            chooser so you can save on this device, scan a QR code with your
                            phone, or use a security key.
                        </AlertDescription>
                    </Alert>

                    {errorMessage && (
                        <Alert variant="destructive" role="alert">
                            <AlertDescription>{errorMessage}</AlertDescription>
                        </Alert>
                    )}

                    {successMessage && (
                        <Alert role="status">
                            <AlertDescription>{successMessage}</AlertDescription>
                        </Alert>
                    )}

                    <Button type="submit" className="w-full" disabled={isPending}>
                        {isPending ? "Waiting for device..." : "Create Passkey"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
