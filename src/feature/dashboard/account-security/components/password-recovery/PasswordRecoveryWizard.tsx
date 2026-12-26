"use client";

import { useState } from "react";

import { Button } from "@/src/components/ui/button";

import { ForgotPasswordCard } from "./ForgotPasswordCard";
import { ResetPasswordFlowCard } from "./ResetPasswordFlowCard";
import { VerifyResetTokenCard } from "./VerifyResetTokenCard";

type PasswordRecoveryWizardProps = {
    initialToken?: string;
    onCompleted?: (message: string) => void;
};

export function PasswordRecoveryWizard({
    initialToken = "",
    onCompleted,
}: PasswordRecoveryWizardProps) {
    const [recoveryToken, setRecoveryToken] = useState<string | null>(null);
    const [showVerifyStep, setShowVerifyStep] = useState(Boolean(initialToken));

    if (recoveryToken) {
        return (
            <ResetPasswordFlowCard
                recoveryToken={recoveryToken}
                onResetSuccess={onCompleted}
                onRestart={() => {
                    setRecoveryToken(null);
                    setShowVerifyStep(true);
                }}
            />
        );
    }

    if (showVerifyStep) {
        return (
            <VerifyResetTokenCard
                initialToken={initialToken}
                onVerified={(token) => setRecoveryToken(token)}
            />
        );
    }

    return (
        <div className="space-y-4">
            <ForgotPasswordCard onRequested={() => setShowVerifyStep(true)} />
            <div className="text-right">
                <Button
                    type="button"
                    variant="link"
                    onClick={() => setShowVerifyStep(true)}
                    className="h-auto p-0 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                >
                    Already have a reset token?
                </Button>
            </div>
        </div>
    );
}