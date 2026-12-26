"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/src/providers/AuthProvider";
import { Button } from "@/src/components/ui/button";
import { queryKeys } from "@/src/lib/api/client/query-keys";
import { authSecurityApi } from "@/src/feature/dashboard/account-security/api/auth-security.api";
import type { AuditLogParams } from "@/src/feature/dashboard/account-security/types/auth-security.types";

const ACTIONS = ["admin_account_created", "invitation_revoked", "admin_disabled", "admin_enabled", "admin_role_changed", "admin_sessions_revoked", "admin_mfa_reset", "role_permissions_set", "role_created", "role_updated", "role_deleted", "password_changed", "passkey_revoked", "totp_replaced", "totp_revoked", "recovery_codes_regenerated", "admin_deleted"];

export function AdminAuditLogsPage() {
  const { user } = useAuth();
  const [draft, setDraft] = useState<AuditLogParams>({ limit: 50, offset: 0 });
  const [filters, setFilters] = useState<AuditLogParams>({ limit: 50, offset: 0 });
  const allowed = user?.roles.includes("super_admin") || user?.permissions.includes("administrators:manage") || false;
  const query = useQuery({ queryKey: queryKeys.admin.auditLogs(filters as Record<string, string | number | boolean | undefined>), queryFn: () => authSecurityApi.auditLogs(filters), enabled: allowed });
  if (!allowed) return <main className="p-6"><h1 className="text-xl font-semibold">Audit Logs</h1><p role="alert" className="mt-3 text-sm text-destructive">You do not have permission to view administrator audit logs.</p></main>;
  const result = query.data;
  return <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
    <header><h1 className="text-2xl font-semibold">Audit Logs</h1><p className="mt-1 text-sm text-muted-foreground">Administrator account and security activity.</p></header>
    <form className="grid gap-3 rounded-lg border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(event) => { event.preventDefault(); setFilters({ ...draft, limit: 50, offset: 0 }); }}>
      <label className="text-sm">Actor admin ID<input className="mt-1 block w-full rounded border border-input bg-background px-2 py-2" value={draft.actor_admin_user_id ?? ""} onChange={(event) => setDraft({ ...draft, actor_admin_user_id: event.target.value })} /></label>
      <label className="text-sm">Target admin ID<input className="mt-1 block w-full rounded border border-input bg-background px-2 py-2" value={draft.target_admin_user_id ?? ""} onChange={(event) => setDraft({ ...draft, target_admin_user_id: event.target.value })} /></label>
      <label className="text-sm">Action<select className="mt-1 block w-full rounded border border-input bg-background px-2 py-2" value={draft.action ?? ""} onChange={(event) => setDraft({ ...draft, action: event.target.value || undefined })}><option value="">All actions</option>{ACTIONS.map((action) => <option key={action}>{action}</option>)}</select></label>
      <div className="flex items-end"><Button type="submit">Apply filters</Button></div>
    </form>
    {query.isPending ? <p className="text-sm text-muted-foreground">Loading audit logs…</p> : query.isError ? <p role="alert" className="text-sm text-destructive">{query.error.message}</p> : <>
      <p className="text-sm text-muted-foreground">{result?.total ?? 0} events</p>
      <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-muted"><tr>{["Time", "Action", "Actor", "Target", "Details", "IP"].map((name) => <th key={name} className="px-3 py-2 font-medium">{name}</th>)}</tr></thead><tbody>{result?.items.map((item) => <tr key={item.id} className="border-t border-border align-top"><td className="whitespace-nowrap px-3 py-2">{new Date(item.created_at).toLocaleString()}</td><td className="px-3 py-2 font-mono text-xs">{item.action}</td><td className="px-3 py-2 font-mono text-xs">{item.actor_admin_user_id ?? "System"}</td><td className="px-3 py-2 font-mono text-xs">{item.target_admin_user_id ?? "—"}</td><td className="max-w-md break-words px-3 py-2"><pre className="whitespace-pre-wrap text-xs">{JSON.stringify(item.details, null, 2)}</pre></td><td className="px-3 py-2">{item.ip_address ?? "—"}</td></tr>)}</tbody></table>{result?.items.length === 0 && <p className="p-4 text-sm text-muted-foreground">No matching audit events.</p>}</div>
      <div className="flex items-center justify-between"><Button variant="outline" disabled={(filters.offset ?? 0) === 0 || query.isFetching} onClick={() => setFilters((current) => ({ ...current, offset: Math.max(0, (current.offset ?? 0) - (current.limit ?? 50)) }))}>Previous</Button><span className="text-sm">{(filters.offset ?? 0) + 1}–{Math.min((filters.offset ?? 0) + (result?.items.length ?? 0), result?.total ?? 0)} of {result?.total ?? 0}</span><Button variant="outline" disabled={!result || (filters.offset ?? 0) + result.items.length >= result.total || query.isFetching} onClick={() => setFilters((current) => ({ ...current, offset: (current.offset ?? 0) + (current.limit ?? 50) }))}>Next</Button></div>
    </>}
  </main>;
}
