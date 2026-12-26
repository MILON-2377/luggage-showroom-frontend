"use client";

import { useRef, useState } from "react";
import { CheckCircle2, KeyRound, ShieldAlert, X } from "lucide-react";

import { Alert, AlertDescription } from "@/src/components/ui/alert";
import { Button } from "@/src/components/ui/button";

import type { StepUpProofRequest } from "../../../account-security/types/auth-security.types";
import type {
  AdminAccountSummaryResponse,
  RevokeInvitedAccountRequest,
} from "../../types/admin-accounts.types";



export interface RevokeInvitationDialogProps {
  account: AdminAccountSummaryResponse | null;
  isSubmitting: boolean;
  error: Error | null;
  onClose: () => void;
  onVerifyStepUp: (action: "revoke_invitation") => Promise<StepUpProofRequest>;
  onConfirm: (adminUserId: string, payload: RevokeInvitedAccountRequest) => void;
}

export function RevokeInvitationDialog({
  account,
  isSubmitting,
  error,
  onClose,
  onVerifyStepUp,
  onConfirm,
}: RevokeInvitationDialogProps) {
  const [stepUpProof, setStepUpProof] = useState<StepUpProofRequest | null>(
    null,
  );
  const [isVerifying, setIsVerifying] = useState(false);
  const [stepUpError, setStepUpError] = useState<string | null>(null);

  const verifyingRef = useRef(false);

  if (!account) return null;

  const busy = isSubmitting || isVerifying;

  async function handleVerifyStepUp() {
    if (verifyingRef.current || busy) return;

    verifyingRef.current = true;
    setIsVerifying(true);
    setStepUpError(null);

    try {
      const proof = await onVerifyStepUp("revoke_invitation");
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

  function handleConfirm() {
    if (!account || !stepUpProof || busy) return;

    onConfirm(account.id, {
      step_up: stepUpProof,
    });
  }

  function handleClose() {
    setStepUpError(null);
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="revoke-invite-title"
      className="w-full max-w-md rounded-xl border border-border bg-background shadow-lg"
    >
      <div className="flex items-start justify-between border-b border-border px-6 py-4">
        <div className="space-y-1">
          <h3 id="revoke-invite-title" className="text-base font-semibold">
            Revoke Invitation
          </h3>
          <p className="text-xs text-muted-foreground">
            Invalidate the pending invitation for{" "}
            <span className="font-medium text-foreground">{account.email}</span>.
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleClose}
          disabled={busy}
          aria-label="Close dialog"
        >
          <X className="size-4" />
        </Button>
      </div>

      <div className="space-y-5 p-6">
        <Alert variant="destructive">
          <ShieldAlert className="size-4" />
          <AlertDescription className="text-xs">
            The recipient will no longer be able to accept this invitation link.
            Send a new invitation later if access is still needed.
          </AlertDescription>
        </Alert>

        <section className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Step-Up Verification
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
            Confirm with your passkey or authenticator before revoking this
            invitation.
          </p>

          <Button
            type="button"
            variant={stepUpProof ? "outline" : "secondary"}
            size="sm"
            onClick={handleVerifyStepUp}
            disabled={busy}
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
            onClick={handleClose}
            disabled={busy}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={!stepUpProof || busy}
            onClick={handleConfirm}
          >
            {isSubmitting ? "Revoking..." : "Revoke Invitation"}
          </Button>
        </div>
      </div>
    </div>
  );
}