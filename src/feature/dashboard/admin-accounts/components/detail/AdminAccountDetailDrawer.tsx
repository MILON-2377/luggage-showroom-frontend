"use client";

import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

import type { AdminAccountDetailResponse } from "../../types/admin-accounts.types";

export interface AdminAccountDetailDrawerProps {
  account: AdminAccountDetailResponse | undefined;
  isLoading: boolean;
  error: Error | null;
  onClose: () => void;
  canManage?: boolean;
  canDelete?: boolean;
  isBusy?: boolean;
  actionError?: string | null;
  onResetMfa?: () => void;
  onDelete?: () => void;
}

export function AdminAccountDetailDrawer({
  account,
  isLoading,
  error,
  onClose,
  canManage = false,
  canDelete = false,
  isBusy = false,
  actionError,
  onResetMfa,
  onDelete,
}: AdminAccountDetailDrawerProps) {
  if (!account && !isLoading && !error) {
    return null;
  }

  return (
    <aside className="rounded-md border border-border bg-card p-5 space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            {account?.profile?.display_name || account?.email || "Account Details"}
          </h3>
          {account && (
            <p className="text-xs text-muted-foreground">{account.email}</p>
          )}
        </div>
        <Button size="sm" variant="ghost" onClick={onClose}>
          Close
        </Button>
      </div>

      {isLoading && (
        <p className="text-sm text-muted-foreground">Loading account details...</p>
      )}

      {error && (
        <p className="text-sm text-destructive">{error.message}</p>
      )}

      {account && (
        <>
        <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Status</dt>
            <dd className="mt-1">
              <Badge variant="secondary">{account.status}</Badge>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Roles</dt>
            <dd className="mt-1 flex flex-wrap gap-1">
              {account.roles.map((r) => (
                <Badge key={r.id} variant="outline">
                  {r.slug}
                </Badge>
              ))}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Department</dt>
            <dd>{account.profile?.department || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Job Title</dt>
            <dd>{account.profile?.job_title || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Created At</dt>
            <dd>{new Date(account.created_at).toLocaleString()}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Last Login</dt>
            <dd>
              {account.last_login_at
                ? new Date(account.last_login_at).toLocaleString()
                : "Never"}
            </dd>
          </div>
        </dl>
        {actionError && <p role="alert" className="text-sm text-destructive">{actionError}</p>}
        {canManage && account.status === "active" && <Button type="button" variant="outline" disabled={isBusy} onClick={onResetMfa}>Reset MFA</Button>}
        {canDelete && ["inactive", "disabled", "pending_mfa_setup"].includes(account.status) && <Button type="button" variant="destructive" disabled={isBusy} onClick={onDelete}>Delete account</Button>}
        </>
      )}
    </aside>
  );
}
