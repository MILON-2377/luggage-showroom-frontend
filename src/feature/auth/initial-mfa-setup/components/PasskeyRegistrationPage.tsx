
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";
import { useInitialMfaSetupContext } from "../context/initial-mfa-setup.context";
import { EnrollmentRecoveryCodes } from "./EnrollmentRecoveryCodes";
import { isEnrollmentUnavailable } from "../utils/enrollment-error";
import { EnrollmentUnavailable } from "./EnrollmentUnavailable";

import { PasskeyRegistrationForm } from "./PasskeyRegistrationForm";
import { usePasskeyRegistration } from "../hooks/usePasskeyRegistration";

const TOTP_ROUTE = "/initial-mfa-setup/totp";

export function PasskeyRegistrationPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { enrollmentToken, clearEnrollmentSession } = useInitialMfaSetupContext();
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null);

  const { registerPasskey, isPending } = usePasskeyRegistration();

  const [errorMessage, setErrorMessage] = useState("");

  if (recoveryCodes) return <EnrollmentRecoveryCodes codes={recoveryCodes} />;
  if (!enrollmentToken) return <EnrollmentUnavailable />;

  async function handleSubmit(credentialName?: string): Promise<void> {
    setErrorMessage("");

    try {
      const result = await registerPasskey(credentialName);
      setRecoveryCodes(result.recovery_codes);
      clearEnrollmentSession();
    } catch (error) {
      if (isEnrollmentUnavailable(error)) {
        clearEnrollmentSession();
        return;
      }
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to register your passkey. Please try again.",
      );
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl">
            Register Your Passkey
          </CardTitle>

          <CardDescription>
            {t.initialMfaSetup.choose}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <PasskeyRegistrationForm
            onSubmit={handleSubmit}
            isPending={isPending}
            errorMessage={errorMessage}
          />
          <Button
            variant="outline"
            className="w-full"
            disabled={isPending}
            onClick={() => router.replace(TOTP_ROUTE)}
          >
            {t.initialMfaSetup.authenticator}
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
