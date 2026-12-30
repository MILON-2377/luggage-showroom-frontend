"use client";

import Link from "next/link";

import { useLanguage } from "@/src/providers";

export function EnrollmentUnavailable() {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p role="alert">{t.initialMfaSetup.expired}</p>
      <Link className="underline" href="/initial-mfa-setup/resend" replace>
        {t.initialMfaSetup.resend}
      </Link>
    </main>
  );
}
