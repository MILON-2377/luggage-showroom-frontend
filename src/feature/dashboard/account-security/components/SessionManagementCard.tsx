"use client";

import { Button } from "@/src/components/ui/button";
import { useAdminSessions } from "../hooks/useAdminSessions";

function timestamp(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown" : `${date.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

export function SessionManagementCard() {
  const { sessions, revokeOne, revokeOthers, revokeAll } = useAdminSessions();
  const items = sessions.data?.sessions ?? [];

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Active sessions</h2>
          <p className="mt-1 text-sm text-muted-foreground">Review and revoke sessions for your account.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" disabled={revokeOthers.isPending} onClick={() => revokeOthers.mutate()}>
            {revokeOthers.isPending ? "Revoking…" : "Revoke other sessions"}
          </Button>
          <Button type="button" variant="destructive" disabled={revokeAll.isPending} onClick={() => { if (window.confirm("Revoke all sessions, including this one? You will be signed out.")) revokeAll.mutate(); }}>
            {revokeAll.isPending ? "Revoking…" : "Revoke all sessions"}
          </Button>
        </div>
      </div>

      {sessions.isPending && <p className="text-sm text-muted-foreground">Loading sessions…</p>}
      {sessions.isError && <p role="alert" className="text-sm text-destructive">{sessions.error.message}</p>}
      {!sessions.isPending && !sessions.isError && items.length === 0 && <p className="text-sm text-muted-foreground">No active sessions found.</p>}

      <ul className="space-y-3">
        {items.map((session) => {
          const details = [session.browser, session.operating_system, session.device_type, session.ip_address].filter(Boolean).join(" · ");
          return (
            <li key={session.id} className="flex flex-col gap-3 rounded-lg border border-border p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-medium">{session.device_name || session.device_type || "Unknown device"}{session.is_current && <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">Current session</span>}</p>
                <p className="mt-1 text-xs text-muted-foreground">{details || "Device details unavailable"}</p>
                <p className="mt-1 text-xs text-muted-foreground">Created {timestamp(session.created_at)} · Last active {timestamp(session.last_activity_at)} · Expires {timestamp(session.expires_at)}</p>
              </div>
              <Button type="button" size="sm" variant="outline" disabled={revokeOne.isPending} onClick={() => revokeOne.mutate({ id: session.id, isCurrent: session.is_current })}>
                Revoke session
              </Button>
            </li>
          );
        })}
      </ul>
      {[revokeOne, revokeOthers, revokeAll].some((mutation) => mutation.isError) && (
        <p role="alert" className="text-sm text-destructive">{revokeOne.error?.message ?? revokeOthers.error?.message ?? revokeAll.error?.message}</p>
      )}
      {revokeOne.isSuccess && !revokeOne.variables?.isCurrent && <p role="status" className="text-sm text-emerald-600">Session revoked.</p>}
      {revokeOthers.isSuccess && <p role="status" className="text-sm text-emerald-600">Revoked {revokeOthers.data.revoked_count} other sessions.</p>}
    </section>
  );
}
