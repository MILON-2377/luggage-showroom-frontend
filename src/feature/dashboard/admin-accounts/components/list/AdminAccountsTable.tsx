"use client";

import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

import type { AdminAccountSummaryResponse } from "../../types/admin-accounts.types";

export interface AdminAccountsTableProps {
  items: AdminAccountSummaryResponse[];
  isLoading: boolean;
  selectedId: string | null;
  onSelectAccount: (id: string) => void;
  onOpenRoleDialog: (account: AdminAccountSummaryResponse) => void;
  onOpenDisableDialog: (account: AdminAccountSummaryResponse) => void;
  onEnableAccount: (id: string) => void;
  onOpenRevokeSessionsDialog: (account: AdminAccountSummaryResponse) => void;
  onResendInvitation?: (id: string) => void;
  onOpenRevokeInvitationDialog?: (account: AdminAccountSummaryResponse) => void;
  isEnablingId?: string | null;
  isResendingInviteId?: string | null;
}

export function AdminAccountsTable({
  items,
  isLoading,
  selectedId,
  onSelectAccount,
  onOpenRoleDialog,
  onOpenDisableDialog,
  onEnableAccount,
  onOpenRevokeSessionsDialog,
  onResendInvitation,
  onOpenRevokeInvitationDialog,
  isEnablingId,
  isResendingInviteId,
}: AdminAccountsTableProps) {
  if (isLoading) {
    return (
      <div className="rounded-md border border-border p-6 text-sm text-muted-foreground">
        Loading admin accounts...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-md border border-border p-6 text-sm text-muted-foreground">
        No admin accounts match the current filters.
      </div>
    );
  }

  return (
    <div className="rounded-md border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Account</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Roles</TableHead>
            <TableHead>Last Login</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((account) => {
            const isDisabled =
              account.status === "suspended" || account.status === "inactive";
            const isPendingInvite = account.status === "pending_verification";
            const isEnabling = isEnablingId === account.id;
            const isResendingInvite = isResendingInviteId === account.id;

            return (
              <TableRow
                key={account.id}
                data-state={selectedId === account.id ? "selected" : undefined}
              >
                <TableCell>
                  <button
                    type="button"
                    onClick={() => onSelectAccount(account.id)}
                    className="text-left hover:underline"
                  >
                    <div className="font-medium text-foreground">
                      {account.display_name || account.email}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {account.email}
                    </div>
                  </button>
                </TableCell>
                <TableCell>
                  <Badge variant={isDisabled ? "destructive" : "secondary"}>
                    {account.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {account.roles.map((r) => (
                      <Badge key={r.id} variant="outline">
                        {r.slug}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {account.last_login_at
                    ? new Date(account.last_login_at).toLocaleString()
                    : "Never"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="inline-flex flex-wrap justify-end gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onSelectAccount(account.id)}
                    >
                      Details
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onOpenRoleDialog(account)}
                    >
                      Role
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onOpenRevokeSessionsDialog(account)}
                    >
                      Revoke
                    </Button>
                    {isPendingInvite && onResendInvitation && (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={isResendingInvite}
                        onClick={() => onResendInvitation(account.id)}
                      >
                        {isResendingInvite ? "Resending..." : "Resend Invite"}
                      </Button>
                    )}
                    {isPendingInvite && onOpenRevokeInvitationDialog && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onOpenRevokeInvitationDialog(account)}
                      >
                        Revoke Invite
                      </Button>
                    )}
                    {isDisabled ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={isEnabling}
                        onClick={() => onEnableAccount(account.id)}
                      >
                        {isEnabling ? "Enabling..." : "Enable"}
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => onOpenDisableDialog(account)}
                      >
                        Disable
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}