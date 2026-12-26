// src/feature/dashboard/account-security/components/password-recovery/ResetPasswordFlowCard.tsx
"use client";

import { useState, type FormEvent } from "react";

import { useResetPasswordMutation } from "../../hooks/useAuthSecurityMutations";
import { useStepUpVerification } from "../../hooks/useStepUpVerification";

type ResetPasswordFlowCardProps = {
    recoveryToken: string;
    onResetSuccess?: (message: string) => void;
    onRestart?: () => void;
};

export function ResetPasswordFlowCard({
    recoveryToken,
    onResetSuccess,
    onRestart,
}: ResetPasswordFlowCardProps) {
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const stepUp = useStepUpVerification();
    const resetMutation = useResetPasswordMutation();

    const isSubmitting = stepUp.isPending || resetMutation.isPending;

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrorMessage(null);
        setSuccessMessage(null);

        if (newPassword.length < 12) {
            setErrorMessage("New password must be at least 12 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setErrorMessage("New password and confirmation do not match.");
            return;
        }

        try {
            const stepUpProof = await stepUp.verifyForRecovery(recoveryToken);

            const response = await resetMutation.mutateAsync({
                recovery_token: recoveryToken,
                new_password: newPassword,
                step_up: stepUpProof,
            });

            setNewPassword("");
            setConfirmPassword("");
            stepUp.reset();
            setSuccessMessage(response.message);
            onResetSuccess?.(response.message);
        } catch (err) {
            setErrorMessage(
                err instanceof Error ? err.message : "Unable to reset password.",
            );
        }
    }

    const displayError = errorMessage ?? resetMutation.error?.message ?? null;

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
                Set New Password
            </h2>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Complete passkey step-up verification to reset your password and sign out active sessions.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                    <label
                        htmlFor="reset-new-password"
                        className="block text-xs font-medium text-[var(--foreground)]"
                    >
                        New password
                    </label>
                    <input
                        id="reset-new-password"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={12}
                        maxLength={128}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)]"
                    />
                </div>

                <div>
                    <label
                        htmlFor="reset-confirm-password"
                        className="block text-xs font-medium text-[var(--foreground)]"
                    >
                        Confirm new password
                    </label>
                    <input
                        id="reset-confirm-password"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={12}
                        maxLength={128}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)]"
                    />
                </div>

                {displayError ? (
                    <p role="alert" className="text-xs text-red-400">
                        {displayError}
                    </p>
                ) : null}

                {successMessage ? (
                    <p role="status" className="text-xs text-emerald-400">
                        {successMessage}
                    </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-3">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] disabled:opacity-50"
                    >
                        {stepUp.isPending
                            ? "Verifying passkey…"
                            : resetMutation.isPending
                              ? "Resetting password…"
                              : "Reset password"}
                    </button>

                    {onRestart ? (
                        <button
                            type="button"
                            onClick={onRestart}
                            className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                        >
                            Verify another token
                        </button>
                    ) : null}
                </div>
            </form>
        </section>
    );
}