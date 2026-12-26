import { KeyRound, LockKeyhole, ShieldCheck } from "lucide-react";

import { Badge } from "@/src/components/ui/badge";

export function AccountSecurityHeader() {
  return (
    <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
          <ShieldCheck className="size-4 text-primary" />
          <span>Security &amp; Authentication</span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Account Security
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Manage your sign-in credentials, hardware or biometric passkeys, and
          step-up verification settings.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary" className="gap-1.5 py-1">
          <LockKeyhole className="size-3.5" />
          Password Active
        </Badge>
        <Badge variant="outline" className="gap-1.5 py-1">
          <KeyRound className="size-3.5" />
          WebAuthn / FIDO2
        </Badge>
      </div>
    </header>
  );
}