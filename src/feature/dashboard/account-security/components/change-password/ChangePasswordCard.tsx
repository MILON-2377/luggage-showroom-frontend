"use client";

import { useState, type FormEvent } from "react";

import { useChangePasswordMutation } from "../../hooks/useAuthSecurityMutations";
import { useStepUpVerification } from "../../hooks/useStepUpVerification";

export function ChangePasswordCard() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [validationError, setValidationError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const stepUp = useStepUpVerification();
    const changePasswordMutation = useChangePasswordMutation();

    const isSubmitting = stepUp.isPending || changePasswordMutation.isPending;

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setValidationError(null);
        setSuccessMessage(null);

        if (newPassword.length < 12) {
            setValidationError("New password must be at least 12 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setValidationError("New password and confirmation do not match.");
            return;
        }

        try {
            const stepUpProof = await stepUp.verifySignedIn("change_password");

            const result = await changePasswordMutation.mutateAsync({
                current_password: currentPassword,
                new_password: newPassword,
                step_up: stepUpProof,
            });

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            stepUp.reset();
            setSuccessMessage(result.message);
        } catch (err) {
            if (err instanceof Error) {
                setValidationError(err.message);
            } else {
                setValidationError("Unable to change password.");
            }
        }
    }

    const displayError =
        validationError ?? changePasswordMutation.error?.message ?? null;

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
                Change Password
            </h2>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Requires your current password and passkey step-up verification.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                    <label
                        htmlFor="current-password"
                        className="block text-xs font-medium text-[var(--foreground)]"
                    >
                        Current password
                    </label>
                    <input
                        id="current-password"
                        type="password"
                        autoComplete="current-password"
                        required
                        maxLength={128}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)]"
                    />
                </div>

                <div>
                    <label
                        htmlFor="new-password"
                        className="block text-xs font-medium text-[var(--foreground)]"
                    >
                        New password
                    </label>
                    <input
                        id="new-password"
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
                        htmlFor="confirm-new-password"
                        className="block text-xs font-medium text-[var(--foreground)]"
                    >
                        Confirm new password
                    </label>
                    <input
                        id="confirm-new-password"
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

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] disabled:opacity-50"
                >
                    {stepUp.isPending
                        ? "Verifying passkey…"
                        : changePasswordMutation.isPending
                            ? "Updating password…"
                            : "Update password"}
                </button>
            </form>
        </section>
    );
}