// src/feature/dashboard/account-security/components/password-recovery/VerifyResetTokenCard.tsx
"use client";

import { useState, type FormEvent } from "react";

import { authSecurityApi } from "../../api/auth-security.api";

type VerifyResetTokenCardProps = {
    initialToken?: string;
    onVerified: (recoveryToken: string) => void;
    endpoint?: "password-reset" | "reset-password";
};

export function VerifyResetTokenCard({
    initialToken = "",
    onVerified,
    endpoint = "password-reset",
}: VerifyResetTokenCardProps) {
    const [token, setToken] = useState(initialToken);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [isPending, setIsPending] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrorMessage(null);

        const trimmed = token.trim();
        if (trimmed.length < 32 || trimmed.length > 128) {
            setErrorMessage("Recovery token must be between 32 and 128 characters.");
            return;
        }

        try {
            setIsPending(true);
            const response = endpoint === "reset-password"
                ? await authSecurityApi.verifyResetPasswordToken({ token: trimmed })
                : await authSecurityApi.verifyPasswordReset({ token: trimmed });
            onVerified(response.recovery_token);
        } catch (err) {
            setErrorMessage(
                err instanceof Error
                    ? err.message
                    : "Unable to verify recovery token.",
            );
        } finally { setIsPending(false); }
    }

    const displayError = errorMessage;

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
                Verify Recovery Token
            </h2>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Validate the reset token from your email to obtain a short-lived recovery token.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                    <label
                        htmlFor="reset-token"
                        className="block text-xs font-medium text-[var(--foreground)]"
                    >
                        Reset token
                    </label>
                    <input
                        id="reset-token"
                        type="text"
                        autoComplete="one-time-code"
                        required
                        minLength={32}
                        maxLength={128}
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-sm text-[var(--foreground)]"
                    />
                </div>

                {displayError ? (
                    <p role="alert" className="text-xs text-red-400">
                        {displayError}
                    </p>
                ) : null}

                <button
                    type="submit"
                    disabled={isPending}
                    className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] disabled:opacity-50"
                >
                    {isPending ? "Verifying…" : "Verify token"}
                </button>
            </form>
        </section>
    );
}
