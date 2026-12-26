"use client";

import { useState, type FormEvent } from "react";

import { useForgotPasswordMutation } from "../../hooks/useAuthSecurityMutations";

export type ForgotPasswordCardProps = {
    onRequested?: (email: string) => void;
};

export function ForgotPasswordCard({ onRequested }: ForgotPasswordCardProps) {
    const [email, setEmail] = useState("");
    const [statusMessage, setStatusMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const forgotPasswordMutation = useForgotPasswordMutation();

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatusMessage(null);
        setErrorMessage(null);

        const trimmedEmail = email.trim();

        try {
            const response = await forgotPasswordMutation.mutateAsync({
                email: trimmedEmail,
            });
            setStatusMessage(response.message);
            onRequested?.(trimmedEmail);
        } catch (err) {
            if (err instanceof Error) {
                setErrorMessage(err.message);
            } else {
                setErrorMessage("Unable to send recovery instructions.");
            }
        }
    }

    const displayError =
        errorMessage ?? forgotPasswordMutation.error?.message ?? null;

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
                Forgot Password
            </h2>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Enter your admin email address to request password recovery instructions.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                    <label
                        htmlFor="recovery-email"
                        className="block text-xs font-medium text-[var(--foreground)]"
                    >
                        Admin email
                    </label>
                    <input
                        id="recovery-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)]"
                    />
                </div>

                {displayError ? (
                    <p role="alert" className="text-xs text-red-400">
                        {displayError}
                    </p>
                ) : null}

                {statusMessage ? (
                    <p role="status" className="text-xs text-emerald-400">
                        {statusMessage}
                    </p>
                ) : null}

                <button
                    type="submit"
                    disabled={forgotPasswordMutation.isPending}
                    className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-medium text-[var(--background)] disabled:opacity-50"
                >
                    {forgotPasswordMutation.isPending
                        ? "Sending…"
                        : "Send recovery instructions"}
                </button>
            </form>
        </section>
    );
}