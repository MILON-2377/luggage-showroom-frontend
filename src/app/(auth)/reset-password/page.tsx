import { Suspense } from "react";

import { PasswordRecoveryWizard } from "@/src/feature/dashboard/account-security";

type ResetPasswordPageProps = {
    searchParams: Promise<{ token?: string }>;
};

async function ResetPasswordWizardLoader({
    searchParams,
}: ResetPasswordPageProps) {
    const { token } = await searchParams;

    return <PasswordRecoveryWizard initialToken={token ?? ""} />;
}

export default function ResetPasswordPage({
    searchParams,
}: ResetPasswordPageProps) {
    return (
        <main className="mx-auto max-w-xl p-6">
            <Suspense
                fallback={
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-xs text-[var(--muted-foreground)]">
                        Loading recovery flow…
                    </div>
                }
            >
                <ResetPasswordWizardLoader searchParams={searchParams} />
            </Suspense>
        </main>
    );
}