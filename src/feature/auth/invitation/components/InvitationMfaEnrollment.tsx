"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";

import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/alert";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";

import { usePasskeyRegistrationOptions } from "../../initial-mfa-setup/hooks/usePasskeyRegistrationOptions";
import { usePasskeyRegistrationVerification } from "../../initial-mfa-setup/hooks/usePasskeyRegistrationVerfication";
import { useTotpEnrollment } from "../../initial-mfa-setup/hooks/useTotpEnrollment";
import { useTotpVerification } from "../../initial-mfa-setup/hooks/useTotpVerification";
import {
  buildPasskeyCreationOptions,
  serializePasskeyRegistrationCredential,
} from "../../initial-mfa-setup/utils/passkey-registration.utils";

type InvitationMfaEnrollmentProps = {
  enrollmentToken: string;
};

type EnrollmentView = "choose" | "totp" | "recovery" | "complete";

function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

function isUserCancellation(error: unknown): boolean {
  return (
    error instanceof DOMException &&
    (error.name === "NotAllowedError" || error.name === "AbortError")
  );
}

export function InvitationMfaEnrollment({
  enrollmentToken,
}: InvitationMfaEnrollmentProps) {
  const router = useRouter();
  const inFlightRef = useRef(false);
  const [view, setView] = useState<EnrollmentView>("choose");
  const [totpSecret, setTotpSecret] = useState("");
  const [provisioningUri, setProvisioningUri] = useState("");
  const [code, setCode] = useState("");
  const [credentialName, setCredentialName] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isPasskeyPending, setIsPasskeyPending] = useState(false);

  const totpEnrollment = useTotpEnrollment();
  const totpVerification = useTotpVerification();
  const passkeyOptions = usePasskeyRegistrationOptions();
  const passkeyVerification = usePasskeyRegistrationVerification();

  useEffect(() => {
    if (view !== "complete") return;

    const timer = window.setTimeout(() => router.replace("/login"), 1200);
    return () => window.clearTimeout(timer);
  }, [router, view]);

  function showRecoveryCodes(codes: string[]) {
    setRecoveryCodes(codes);
    setCode("");
    setErrorMessage("");
    setView("recovery");
  }

  async function beginTotpEnrollment() {
    setErrorMessage("");

    try {
      const enrollment = await totpEnrollment.mutateAsync({
        enrollment_token: enrollmentToken,
      });
      setTotpSecret(enrollment.secret);
      setProvisioningUri(enrollment.provisioning_uri);
      setView("totp");
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, "Unable to start authenticator enrollment."),
      );
    }
  }

  async function verifyTotp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setErrorMessage("Enter the 6-digit code from your authenticator app.");
      return;
    }

    setErrorMessage("");
    try {
      const response = await totpVerification.mutateAsync({
        enrollment_token: enrollmentToken,
        code,
      });
      showRecoveryCodes(response.recovery_codes);
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, "The authenticator code was rejected."),
      );
    }
  }

  async function registerPasskey() {
    if (inFlightRef.current) return;

    if (
      typeof window === "undefined" ||
      !window.isSecureContext ||
      !window.PublicKeyCredential ||
      !navigator.credentials
    ) {
      setErrorMessage(
        "Passkey enrollment requires a supported browser and secure connection.",
      );
      return;
    }

    inFlightRef.current = true;
    setIsPasskeyPending(true);
    setErrorMessage("");

    try {
      const optionsResponse = await passkeyOptions.mutateAsync({
        enrollment_token: enrollmentToken,
      });
      const publicKey = buildPasskeyCreationOptions(optionsResponse.options);

      let credential: Credential | null;
      try {
        credential = await navigator.credentials.create({ publicKey });
      } catch (error) {
        if (isUserCancellation(error)) {
          throw new Error("Passkey enrollment was cancelled.");
        }
        throw error;
      }

      if (!(credential instanceof PublicKeyCredential)) {
        throw new Error("Passkey enrollment was cancelled or failed.");
      }

      const serializedCredential =
        await serializePasskeyRegistrationCredential(credential);
      const response = await passkeyVerification.mutateAsync({
        enrollment_token: enrollmentToken,
        credential: serializedCredential,
        ...(credentialName.trim()
          ? { credential_name: credentialName.trim() }
          : {}),
      });

      showRecoveryCodes(response.recovery_codes);
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, "Unable to register your passkey. Try again."),
      );
    } finally {
      inFlightRef.current = false;
      setIsPasskeyPending(false);
    }
  }

  if (view === "complete") {
    return (
      <section className="space-y-3 rounded-md border border-border bg-card p-6 text-center">
        <h2 className="text-lg font-semibold">Security setup complete</h2>
        <p className="text-sm text-muted-foreground">
          Redirecting you to administrator sign in…
        </p>
      </section>
    );
  }

  if (view === "recovery") {
    return (
      <section className="space-y-5 rounded-md border border-border bg-card p-6">
        <div>
          <h2 className="text-lg font-semibold">Save your recovery codes</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            These codes are shown once. Store them somewhere safe before
            continuing.
          </p>
        </div>
        <ol className="grid grid-cols-1 gap-2 rounded-md bg-muted p-4 font-mono text-sm sm:grid-cols-2">
          {recoveryCodes.map((recoveryCode) => (
            <li key={recoveryCode}>{recoveryCode}</li>
          ))}
        </ol>
        <Button
          type="button"
          onClick={() => {
            setRecoveryCodes([]);
            setView("complete");
          }}
        >
          I saved my recovery codes
        </Button>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-md border border-border bg-card p-6">
      <div>
        <h2 className="text-lg font-semibold">Set up multi-factor security</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose an authenticator app or register a passkey for this account.
        </p>
      </div>

      {view === "choose" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            type="button"
            variant="outline"
            onClick={beginTotpEnrollment}
            disabled={totpEnrollment.isPending || isPasskeyPending}
          >
            {totpEnrollment.isPending ? "Starting…" : "Use an authenticator app"}
          </Button>
          <Button
            type="button"
            onClick={registerPasskey}
            disabled={isPasskeyPending || totpEnrollment.isPending}
          >
            {isPasskeyPending ? "Registering passkey…" : "Register a passkey"}
          </Button>
        </div>
      )}

      {view === "totp" && (
        <div className="space-y-5">
          <div className="flex justify-center rounded-md bg-white p-4">
            <QRCodeSVG value={provisioningUri} size={192} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="totp-secret">Manual setup key</Label>
            <Input id="totp-secret" value={totpSecret} readOnly />
          </div>
          <form className="space-y-3" onSubmit={verifyTotp}>
            <Label htmlFor="totp-code">Authenticator code</Label>
            <Input
              id="totp-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={code}
              onChange={(event) =>
                setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              disabled={totpVerification.isPending}
              required
            />
            <Button type="submit" disabled={totpVerification.isPending}>
              {totpVerification.isPending ? "Verifying…" : "Verify authenticator"}
            </Button>
          </form>
        </div>
      )}

      {view === "choose" && (
        <div className="space-y-2">
          <Label htmlFor="invitation-passkey-name">
            Passkey device name (optional)
          </Label>
          <Input
            id="invitation-passkey-name"
            value={credentialName}
            onChange={(event) => setCredentialName(event.target.value)}
            maxLength={100}
            disabled={isPasskeyPending}
            placeholder="e.g. Work laptop"
          />
        </div>
      )}

      {errorMessage && (
        <Alert variant="destructive" role="alert">
          <AlertTitle>Setup could not continue</AlertTitle>
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}
    </section>
  );
}
