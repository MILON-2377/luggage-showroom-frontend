// src/feature/dashboard/admin-accounts/components/AdminAccountsDashboard.tsx
"use client";

import { useCallback, useState } from "react";

import { Button } from "@/src/components/ui/button";
import { useStepUpVerification } from "@/src/feature/dashboard/account-security";
import type { StepUpProofRequest } from "@/src/feature/dashboard/account-security";

import { useAdminAccountsFilters } from "../hooks/useAdminAccountsFilters";
import {
  useChangeAdminAccountRoleMutation,
  useDisableAdminAccountMutation,
  useEnableAdminAccountMutation,
  useRevokeAdminAccountSessionsMutation,
} from "../hooks/useAdminAccountsMutations";
import {
  useInviteAdminAccountMutation,
  useResendInvitationMutation,
  useRevokeInvitationMutation,
} from "../hooks/useAdminInvitationMutations";
import {
  useAdminAccountDetailQuery,
  useAdminAccountsListQuery,
} from "../hooks/useAdminAccountsQueries";
import type { AdminAccountSummaryResponse } from "../types/admin-accounts.types";
import { AdminAccountDetailDrawer } from "./detail/AdminAccountDetailDrawer";
import { ChangeAdminRoleDialog } from "./dialogs/ChangeAdminRoleDialog";
import { DisableAdminAccountDialog } from "./dialogs/DisableAdminAccountDialog";
import { InviteAdminAccountDialog } from "./dialogs/InviteAdminAccountDialog";
import { RevokeInvitationDialog } from "./dialogs/RevokeInvitationDialog";
import { RevokeSessionsDialog } from "./dialogs/RevokeSessionsDialog";
import { AdminAccountsFilters } from "./list/AdminAccountsFilters";
import { AdminAccountsPagination } from "./list/AdminAccountsPagination";
import { AdminAccountsTable } from "./list/AdminAccountsTable";

function DialogBackdrop({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]">
      {children}
    </div>
  );
}

export function AdminAccountsDashboard() {
  const filters = useAdminAccountsFilters();
  const listQuery = useAdminAccountsListQuery(filters.params);

  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(
    null,
  );
  const [inviteOpen, setInviteOpen] = useState(false);
  const [roleTarget, setRoleTarget] =
    useState<AdminAccountSummaryResponse | null>(null);
  const [disableTarget, setDisableTarget] =
    useState<AdminAccountSummaryResponse | null>(null);
  const [revokeTarget, setRevokeTarget] =
    useState<AdminAccountSummaryResponse | null>(null);
  const [revokeInviteTarget, setRevokeInviteTarget] =
    useState<AdminAccountSummaryResponse | null>(null);

  const detailQuery = useAdminAccountDetailQuery(selectedAccountId);
  const disableMutation = useDisableAdminAccountMutation();
  const enableMutation = useEnableAdminAccountMutation();
  const changeRoleMutation = useChangeAdminAccountRoleMutation();
  const revokeSessionsMutation = useRevokeAdminAccountSessionsMutation();
  const inviteMutation = useInviteAdminAccountMutation();
  const resendInvitationMutation = useResendInvitationMutation();
  const revokeInvitationMutation = useRevokeInvitationMutation();

  const { verifySignedIn } = useStepUpVerification();

  const handleVerifyStepUp = useCallback(
    async (
      action:
        | "create_admin_account"
        | "revoke_invitation"
        | "change_admin_role"
        | "disable_admin_account",
    ): Promise<StepUpProofRequest> => {
      return verifySignedIn(action);
    },
    [verifySignedIn],
  );

  const enablingId = enableMutation.isPending
    ? (enableMutation.variables ?? null)
    : null;
  const resendingInviteId = resendInvitationMutation.isPending
    ? (resendInvitationMutation.variables ?? null)
    : null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AdminAccountsFilters
          q={filters.q}
          status={filters.status}
          role={filters.role}
          onQueryChange={filters.updateQuery}
          onStatusChange={filters.updateStatus}
          onRoleChange={filters.updateRole}
          onReset={filters.resetFilters}
        />

        <Button
          size="sm"
          onClick={() => {
            inviteMutation.reset();
            setInviteOpen(true);
          }}
        >
          Invite Admin
        </Button>
      </div>

      {listQuery.error && (
        <p className="text-sm text-destructive">{listQuery.error.message}</p>
      )}

      {resendInvitationMutation.error && (
        <p className="text-sm text-destructive">
          {resendInvitationMutation.error.message}
        </p>
      )}

      <AdminAccountsTable
        items={listQuery.data?.items ?? []}
        isLoading={listQuery.isLoading}
        selectedId={selectedAccountId}
        onSelectAccount={setSelectedAccountId}
        onOpenRoleDialog={setRoleTarget}
        onOpenDisableDialog={setDisableTarget}
        onEnableAccount={(id) => enableMutation.mutate(id)}
        onOpenRevokeSessionsDialog={setRevokeTarget}
        onResendInvitation={(id) => resendInvitationMutation.mutate(id)}
        onOpenRevokeInvitationDialog={setRevokeInviteTarget}
        isEnablingId={enablingId}
        isResendingInviteId={resendingInviteId}
      />

      <AdminAccountsPagination
        page={filters.page}
        pageSize={filters.pageSize}
        total={listQuery.data?.total ?? 0}
        onPageChange={filters.setPage}
      />

      {inviteOpen && (
        <DialogBackdrop>
          <InviteAdminAccountDialog
            key="invite-open"
            open={inviteOpen}
            isSubmitting={inviteMutation.isPending}
            error={inviteMutation.error}
            onClose={() => {
              inviteMutation.reset();
              setInviteOpen(false);
            }}
            onVerifyStepUp={handleVerifyStepUp}
            onConfirm={(payload) =>
              inviteMutation.mutate(payload, {
                onSuccess: () => setInviteOpen(false),
              })
            }
          />
        </DialogBackdrop>
      )}

      {revokeInviteTarget && (
        <DialogBackdrop>
          <RevokeInvitationDialog
            key={revokeInviteTarget.id}
            account={revokeInviteTarget}
            isSubmitting={revokeInvitationMutation.isPending}
            error={revokeInvitationMutation.error}
            onClose={() => {
              revokeInvitationMutation.reset();
              setRevokeInviteTarget(null);
            }}
            onVerifyStepUp={handleVerifyStepUp}
            onConfirm={(adminUserId, payload) =>
              revokeInvitationMutation.mutate(
                { adminUserId, payload },
                {
                  onSuccess: () => setRevokeInviteTarget(null),
                },
              )
            }
          />
        </DialogBackdrop>
      )}

      {roleTarget && (
        <DialogBackdrop>
          <ChangeAdminRoleDialog
            key={roleTarget.id}
            account={roleTarget}
            isSubmitting={changeRoleMutation.isPending}
            error={changeRoleMutation.error}
            onClose={() => {
              changeRoleMutation.reset();
              setRoleTarget(null);
            }}
            onVerifyStepUp={handleVerifyStepUp}
            onConfirm={(adminUserId, payload) =>
              changeRoleMutation.mutate(
                { adminUserId, payload },
                {
                  onSuccess: () => setRoleTarget(null),
                },
              )
            }
          />
        </DialogBackdrop>
      )}

      {disableTarget && (
        <DialogBackdrop>
          <DisableAdminAccountDialog
            key={disableTarget.id}
            account={disableTarget}
            isSubmitting={disableMutation.isPending}
            error={disableMutation.error}
            onClose={() => {
              disableMutation.reset();
              setDisableTarget(null);
            }}
            onVerifyStepUp={handleVerifyStepUp}
            onConfirm={(adminUserId, step_up) =>
              disableMutation.mutate(
                { adminUserId, payload: { step_up } },
                {
                  onSuccess: () => setDisableTarget(null),
                },
              )
            }
          />
        </DialogBackdrop>
      )}

      {revokeTarget && (
        <DialogBackdrop>
          <RevokeSessionsDialog
            account={revokeTarget}
            isSubmitting={revokeSessionsMutation.isPending}
            error={revokeSessionsMutation.error}
            onClose={() => {
              revokeSessionsMutation.reset();
              setRevokeTarget(null);
            }}
            onConfirm={(adminUserId) =>
              revokeSessionsMutation.mutate(adminUserId, {
                onSuccess: () => setRevokeTarget(null),
              })
            }
          />
        </DialogBackdrop>
      )}

      <AdminAccountDetailDrawer
        account={detailQuery.data}
        isLoading={detailQuery.isFetching}
        error={detailQuery.error}
        onClose={() => setSelectedAccountId(null)}
      />
    </section>
  );
}