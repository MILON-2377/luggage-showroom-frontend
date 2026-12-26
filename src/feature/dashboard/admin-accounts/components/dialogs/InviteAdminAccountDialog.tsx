"use client";

import { useRef, useState } from "react";
import { CheckCircle2, KeyRound, Mail, ShieldCheck, X } from "lucide-react";

import { Alert, AlertDescription } from "@/src/components/ui/alert";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";

import type { StepUpProofRequest } from "../../../account-security/types/auth-security.types";
import type { CreateInvitedAccountRequest } from "../../types/admin-accounts.types";

export interface InviteAdminAccountDialogProps {
  open: boolean;
  isSubmitting: boolean;
  error: Error | null;
  onClose: () => void;
  onVerifyStepUp: (action: "create_admin_account") => Promise<StepUpProofRequest>;
  onConfirm: (payload: CreateInvitedAccountRequest) => void;
}

export function InviteAdminAccountDialog({
  open,
  isSubmitting,
  error,
  onClose,
  onVerifyStepUp,
  onConfirm,
}: InviteAdminAccountDialogProps) {
  const [email, setEmail] = useState("");
  const [roleSlug, setRoleSlug] = useState("");
  const [stepUpProof, setStepUpProof] = useState<StepUpProofRequest | null>(
    null,
  );
  const [isVerifying, setIsVerifying] = useState(false);
  const [stepUpError, setStepUpError] = useState<string | null>(null);

  const verifyingRef = useRef(false);

  if (!open) return null;

  const normalizedEmail = email.trim().toLowerCase();
  const normalizedRole = roleSlug.trim();
  const hasFormFields = normalizedEmail.length > 0 && normalizedRole.length > 0;
  const busy = isSubmitting || isVerifying;

  async function handleVerifyStepUp() {
    if (verifyingRef.current || busy) return;

    verifyingRef.current = true;
    setIsVerifying(true);
    setStepUpError(null);

    try {
      const proof = await onVerifyStepUp("create_admin_account");
      setStepUpProof(proof);
    } catch (err) {
      setStepUpError(
        err instanceof Error
          ? err.message
          : "Step-up verification was cancelled or failed.",
      );
    } finally {
      setIsVerifying(false);
      verifyingRef.current = false;
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasFormFields || !stepUpProof || busy) return;

    onConfirm({
      email: normalizedEmail,
      role_slug: normalizedRole,
      step_up: stepUpProof,
    });
  }

  function handleResetAndClose() {
    setStepUpError(null);
    setStepUpProof(null);
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="invite-admin-title"
      className="w-full max-w-lg rounded-xl border border-border bg-background shadow-lg"
    >
      <div className="flex items-start justify-between border-b border-border px-6 py-4">
        <div className="space-y-1">
          <h3 id="invite-admin-title" className="text-base font-semibold">
            Invite Admin Account
          </h3>
          <p className="text-xs text-muted-foreground">
            Dispatches a single-use invitation link after step-up verification.
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleResetAndClose}
          disabled={busy}
          aria-label="Close dialog"
        >
          <X className="size-4" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 p-6">
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Mail className="size-3.5" />
            <span>1. Invitation Details</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="invite-admin-email">Administrator email</Label>
              <Input
                id="invite-admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@company.com"
                disabled={busy}
                required
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="invite-admin-role">Role slug</Label>
              <Input
                id="invite-admin-role"
                value={roleSlug}
                onChange={(e) => setRoleSlug(e.target.value)}
                placeholder="e.g. admin, operations_admin"
                disabled={busy}
                required
              />
            </div>
          </div>
        </section>

        <section className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary" />
              <span>2. Step-Up Verification</span>
            </div>

            {stepUpProof ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="size-3.5" />
                Verified
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">Required</span>
            )}
          </div>

          <p className="text-xs text-muted-foreground">
            Confirm with your passkey or authenticator before sending the
            invitation. Your entered email and role stay preserved if you retry.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant={stepUpProof ? "outline" : "secondary"}
              size="sm"
              onClick={handleVerifyStepUp}
              disabled={!hasFormFields || busy}
              className="gap-1.5"
            >
              <KeyRound className="size-3.5" />
              {isVerifying
                ? "Waiting for verification..."
                : stepUpProof
                  ? "Re-verify Step-Up"
                  : "Verify Identity"}
            </Button>
          </div>
        </section>

        {stepUpError && (
          <Alert variant="destructive" role="alert">
            <AlertDescription>{stepUpError}</AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive" role="alert">
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        )}

        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleResetAndClose}
            disabled={busy}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="sm"
            disabled={!hasFormFields || !stepUpProof || busy}
          >
            {isSubmitting ? "Sending..." : "Send Invite"}
          </Button>
        </div>
      </form>
    </div>
  );
}