"use client";

import { useRef } from "react";
import { LogOut, X } from "lucide-react";

import { Alert, AlertDescription } from "@/src/components/ui/alert";
import { Button } from "@/src/components/ui/button";

import type { AdminAccountSummaryResponse } from "../../types/admin-accounts.types";

export interface RevokeSessionsDialogProps {
  account: AdminAccountSummaryResponse | null;
  isSubmitting: boolean;
  error: Error | null;
  onClose: () => void;
  onConfirm: (adminUserId: string) => void;
}

export function RevokeSessionsDialog({
  account,
  isSubmitting,
  error,
  onClose,
  onConfirm,
}: RevokeSessionsDialogProps) {
  const submittingRef = useRef(false);

  if (!account) {
    return null;
  }

  function handleConfirm() {
    if (!account || isSubmitting || submittingRef.current) return;
    submittingRef.current = true;
    onConfirm(account.id);
    queueMicrotask(() => {
      submittingRef.current = false;
    });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="revoke-sessions-title"
      className="w-full max-w-md rounded-xl border border-border bg-background shadow-lg"
    >
      <div className="flex items-start justify-between border-b border-border px-6 py-4">
        <div className="space-y-1">
          <h3 id="revoke-sessions-title" className="text-base font-semibold">
            Revoke Active Sessions
          </h3>
          <p className="text-xs text-muted-foreground">
            Sign out{" "}
            <span className="font-medium text-foreground">{account.email}</span>{" "}
            from all active sessions.
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close dialog"
        >
          <X className="size-4" />
        </Button>
      </div>

      <div className="space-y-5 p-6">
        <Alert>
          <LogOut className="size-4" />
          <AlertDescription className="text-xs">
            Active browser and API sessions will terminate immediately. The
            administrator will need to authenticate again on next visit.
          </AlertDescription>
        </Alert>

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
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={isSubmitting}
            onClick={handleConfirm}
          >
            {isSubmitting ? "Revoking..." : "Revoke Sessions"}
          </Button>
        </div>
      </div>
    </div>
  );
}