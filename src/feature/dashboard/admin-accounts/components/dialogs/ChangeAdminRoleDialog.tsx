// src/feature/dashboard/admin-accounts/components/dialogs/ChangeAdminRoleDialog.tsx
"use client";

import { useRef, useState } from "react";
import { CheckCircle2, KeyRound, Shield, X } from "lucide-react";

import { Alert, AlertDescription } from "@/src/components/ui/alert";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";

import type { StepUpProofRequest } from "../../../account-security/types/auth-security.types";
import type {
  AdminAccountSummaryResponse,
  ChangeAdminRoleRequest,
} from "../../types/admin-accounts.types";

export interface ChangeAdminRoleDialogProps {
  account: AdminAccountSummaryResponse | null;
  isSubmitting: boolean;
  error: Error | null;
  onClose: () => void;
  onVerifyStepUp: (action: "change_admin_role") => Promise<StepUpProofRequest>;
  onConfirm: (adminUserId: string, payload: ChangeAdminRoleRequest) => void;
}

export function ChangeAdminRoleDialog({
  account,
  isSubmitting,
  error,
  onClose,
  onVerifyStepUp,
  onConfirm,
}: ChangeAdminRoleDialogProps) {
  const [roleSlug, setRoleSlug] = useState(account?.roles[0]?.slug ?? "");
  const [stepUpProof, setStepUpProof] = useState<StepUpProofRequest | null>(
    null,
  );
  const [isVerifying, setIsVerifying] = useState(false);
  const [stepUpError, setStepUpError] = useState<string | null>(null);

  const verifyingRef = useRef(false);

  if (!account) {
    return null;
  }

  const normalizedRole = roleSlug.trim();
  const hasRole = normalizedRole.length > 0;
  const busy = isSubmitting || isVerifying;

  async function handleVerifyStepUp() {
    if (verifyingRef.current || busy) return;

    verifyingRef.current = true;
    setIsVerifying(true);
    setStepUpError(null);

    try {
      const proof = await onVerifyStepUp("change_admin_role");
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

    if (!account || !hasRole || !stepUpProof || busy) return;

    onConfirm(account.id, {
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
      aria-labelledby="change-role-title"
      className="w-full max-w-md rounded-xl border border-border bg-background shadow-lg"
    >
      <div className="flex items-start justify-between border-b border-border px-6 py-4">
        <div className="space-y-1">
          <h3 id="change-role-title" className="text-base font-semibold">
            Change Admin Role
          </h3>
          <p className="text-xs text-muted-foreground">
            Update the assigned role for{" "}
            <span className="font-medium text-foreground">{account.email}</span>.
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
            <Shield className="size-3.5" />
            <span>1. Target Role</span>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="change-admin-role-slug">Role slug</Label>
            <Input
              id="change-admin-role-slug"
              value={roleSlug}
              onChange={(e) => setRoleSlug(e.target.value)}
              placeholder="e.g. admin, moderator"
              disabled={busy}
              required
            />
            <p className="text-xs text-muted-foreground">
              Current roles:{" "}
              {account.roles.length > 0
                ? account.roles.map((r) => r.slug).join(", ")
                : "none"}
            </p>
          </div>
        </section>

        <section className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              2. Step-Up Verification
            </span>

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
            Confirm with your passkey or authenticator before updating this
            admin role.
          </p>

          <Button
            type="button"
            variant={stepUpProof ? "outline" : "secondary"}
            size="sm"
            onClick={handleVerifyStepUp}
            disabled={!hasRole || busy}
            className="gap-1.5"
          >
            <KeyRound className="size-3.5" />
            {isVerifying
              ? "Waiting for verification..."
              : stepUpProof
                ? "Re-verify Step-Up"
                : "Verify Identity"}
          </Button>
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
            disabled={!hasRole || !stepUpProof || busy}
          >
            {isSubmitting ? "Saving..." : "Update Role"}
          </Button>
        </div>
      </form>
    </div>
  );
}