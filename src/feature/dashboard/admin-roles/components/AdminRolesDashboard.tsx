"use client";

import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/src/providers/AuthProvider";
import { Button } from "@/src/components/ui/button";
import { queryKeys } from "@/src/lib/api/client/query-keys";
import { useStepUpVerification } from "@/src/feature/dashboard/account-security";
import { adminRolesApi } from "../api/admin-roles.api";
import type { PermissionItem, RoleDetail } from "../types/admin-roles.types";

function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return "The role action could not be completed.";
}

function RoleEditor({ role, permissions, canUpdate, canDelete, onDeleted }: { role: RoleDetail; permissions: PermissionItem[]; canUpdate: boolean; canDelete: boolean; onDeleted: () => void }) {
  const queryClient = useQueryClient();
  const stepUp = useStepUpVerification();
  const [name, setName] = useState(role.name);
  const [slug, setSlug] = useState(role.slug);
  const [description, setDescription] = useState(role.description ?? "");
  const [selected, setSelected] = useState(() => role.permissions.map((permission) => permission.code));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const locked = role.is_system_role || pending || stepUp.isPending;

  async function saveDetails() {
    if (!name.trim() || name.trim().length > 100 || !/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(slug) || slug.length > 100 || description.length > 2000) {
      setError("Enter a valid name, lowercase slug, and description of at most 2000 characters.");
      return;
    }
    setPending(true); setError(null); setNotice(null);
    try {
      const step_up = await stepUp.verifySignedIn("update_role");
      await adminRolesApi.update(role.id, { name: name.trim(), slug, description: description.trim() || null, step_up });
      await queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminRoles() });
      await queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminRole(role.id) });
      setNotice("Role details updated.");
    } catch (err) { setError(errorMessage(err)); }
    finally { setPending(false); }
  }

  async function savePermissions() {
    if (selected.length > 200 || selected.some((code) => !/^[a-z][a-z0-9_]*:[a-z][a-z0-9_]*$/.test(code))) {
      setError("Select no more than 200 valid permission codes.");
      return;
    }
    setPending(true); setError(null); setNotice(null);
    try {
      const step_up = await stepUp.verifySignedIn("set_role_permissions");
      await adminRolesApi.setPermissions(role.id, { permission_codes: selected, step_up });
      await queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminRoles() });
      await queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminRole(role.id) });
      setNotice("Role permissions updated.");
    } catch (err) { setError(errorMessage(err)); }
    finally { setPending(false); }
  }

  async function removeRole() {
    if (!window.confirm(`Delete role “${role.name}”? This cannot be undone.`)) return;
    setPending(true); setError(null); setNotice(null);
    try {
      const step_up = await stepUp.verifySignedIn("delete_role");
      await adminRolesApi.remove(role.id, step_up);
      await queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminRoles() });
      onDeleted();
    } catch (err) { setError(errorMessage(err)); }
    finally { setPending(false); }
  }

  return (
    <section className="space-y-5 rounded-xl border border-border bg-card p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div><h2 className="text-xl font-semibold">{role.name}</h2><p className="text-sm text-muted-foreground">{role.slug}{role.is_system_role ? " · System role (locked)" : ""}</p></div>
        {!role.is_system_role && canDelete && <Button type="button" variant="destructive" disabled={locked} onClick={removeRole}>Delete role</Button>}
      </header>
      {role.is_system_role && <p className="rounded-md bg-muted p-3 text-sm">System roles cannot be changed or deleted.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">Name<input value={name} maxLength={100} disabled={locked || !canUpdate} onChange={(event) => setName(event.target.value)} className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2" /></label>
        <label className="text-sm">Slug<input value={slug} maxLength={100} disabled={locked || !canUpdate} onChange={(event) => setSlug(event.target.value)} className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2" /></label>
      </div>
      <label className="block text-sm">Description<textarea value={description} maxLength={2000} disabled={locked || !canUpdate} onChange={(event) => setDescription(event.target.value)} className="mt-1 block min-h-20 w-full rounded-md border border-input bg-background px-3 py-2" /></label>
      {!role.is_system_role && canUpdate && <Button type="button" variant="outline" disabled={locked} onClick={saveDetails}>Save role details</Button>}
      <div className="space-y-3 border-t border-border pt-4">
        <div><h3 className="font-semibold">Permissions</h3><p className="text-sm text-muted-foreground">Saving replaces the role’s full permission set.</p></div>
        <div className="grid gap-2 sm:grid-cols-2">
          {permissions.length === 0 && <p className="text-sm text-muted-foreground">No available permissions found.</p>}
          {permissions.map((permission) => <label key={permission.code} className="flex items-start gap-2 rounded-md border border-border p-2 text-sm"><input type="checkbox" checked={selected.includes(permission.code)} disabled={locked || role.is_system_role} onChange={(event) => setSelected((current) => event.target.checked ? [...current, permission.code] : current.filter((code) => code !== permission.code))} /><span><span className="block font-medium">{permission.name}</span><span className="font-mono text-xs text-muted-foreground">{permission.code}</span></span></label>)}
        </div>
        {!role.is_system_role && canUpdate && <Button type="button" disabled={locked} onClick={savePermissions}>Save permissions</Button>}
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {stepUp.error && <p role="alert" className="text-sm text-destructive">{stepUp.error.message}</p>}
      {notice && <p role="status" className="text-sm text-emerald-600">{notice}</p>}
    </section>
  );
}

export function AdminRolesDashboard() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const stepUp = useStepUpVerification();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const canReadRoles = user?.permissions.includes("roles:read") ?? false;
  const canReadPermissions = user?.permissions.includes("permissions:read") ?? false;
  const canCreate = user?.permissions.includes("roles:create") ?? false;
  const canUpdate = user?.permissions.includes("roles:update") ?? false;
  const canDelete = user?.permissions.includes("roles:delete") ?? false;
  const roles = useQuery({ queryKey: queryKeys.admin.adminRoles(), queryFn: () => adminRolesApi.list(), enabled: canReadRoles });
  const permissions = useQuery({ queryKey: queryKeys.admin.availablePermissions(), queryFn: () => adminRolesApi.permissions(), enabled: canReadPermissions });
  const detail = useQuery({ queryKey: queryKeys.admin.adminRole(selectedId ?? ""), queryFn: () => adminRolesApi.detail(selectedId!), enabled: Boolean(selectedId && canReadRoles) });

  if (!user?.roles.includes("super_admin")) return <p role="alert" className="p-6 text-sm text-destructive">Super-admin access is required.</p>;
  if (!canReadRoles || !canReadPermissions) return <p role="alert" className="p-6 text-sm text-destructive">You do not have permission to view roles and permissions.</p>;

  async function createRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canCreate) return;
    if (!name.trim() || name.trim().length > 100 || !/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(slug) || slug.length > 100 || description.length > 2000) {
      setError("Enter a valid name, lowercase slug, and description of at most 2000 characters.");
      return;
    }
    setPending(true); setError(null); setNotice(null);
    try {
      const step_up = await stepUp.verifySignedIn("create_role");
      const created = await adminRolesApi.create({ name: name.trim(), slug, description: description.trim() || null, step_up });
      await queryClient.invalidateQueries({ queryKey: queryKeys.admin.adminRoles() });
      setName(""); setSlug(""); setDescription(""); setSelectedId(created.id); setNotice("Role created.");
    } catch (err) { setError(errorMessage(err)); }
    finally { setPending(false); }
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <header><p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Super-admin</p><h1 className="mt-1 text-2xl font-semibold">Roles &amp; Permissions</h1><p className="mt-2 text-sm text-muted-foreground">Create roles and manage their complete permission sets. Sensitive changes require passkey verification.</p></header>
      {roles.isPending && <p>Loading roles…</p>}{roles.isError && <p role="alert" className="text-sm text-destructive">{roles.error.message}</p>}
      {permissions.isPending && <p>Loading available permissions…</p>}{permissions.isError && <p role="alert" className="text-sm text-destructive">{permissions.error.message}</p>}
      {roles.data && permissions.data && <div className="grid items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="space-y-2 rounded-xl border border-border bg-card p-4"><h2 className="mb-3 font-semibold">Roles</h2>{roles.data.items.length === 0 && <p className="text-sm text-muted-foreground">No roles found.</p>}{roles.data.items.map((role) => <button type="button" key={role.id} onClick={() => { setSelectedId(role.id); setNotice(null); setError(null); }} className={`block w-full rounded-md border px-3 py-2 text-left ${selectedId === role.id ? "border-primary bg-primary/5" : "border-border"}`}><span className="block text-sm font-medium">{role.name}</span><span className="text-xs text-muted-foreground">{role.slug} · {role.permission_count} permissions</span></button>)}</aside>
        <div className="space-y-5">
          {canCreate && <form onSubmit={createRole} className="space-y-3 rounded-xl border border-border bg-card p-5"><h2 className="text-lg font-semibold">Create role</h2><div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Name<input value={name} maxLength={100} onChange={(event) => setName(event.target.value)} className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2" /></label><label className="text-sm">Slug<input value={slug} maxLength={100} onChange={(event) => setSlug(event.target.value)} pattern="[a-z0-9]+([-_][a-z0-9]+)*" className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2" /></label></div><label className="block text-sm">Description<textarea value={description} maxLength={2000} onChange={(event) => setDescription(event.target.value)} className="mt-1 block min-h-16 w-full rounded-md border border-input bg-background px-3 py-2" /></label><Button type="submit" disabled={pending || stepUp.isPending}>{pending || stepUp.isPending ? "Verifying…" : "Create role"}</Button></form>}
          {selectedId && detail.isPending && <p>Loading role details…</p>}{selectedId && detail.isError && <p role="alert" className="text-sm text-destructive">{detail.error.message}</p>}
          {!selectedId && <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">Select a role to view its details and permissions.</p>}
          {detail.data && <RoleEditor key={detail.data.id} role={detail.data} permissions={permissions.data.items} canUpdate={canUpdate} canDelete={canDelete} onDeleted={() => { setSelectedId(null); setNotice("Role deleted."); }} />}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}{stepUp.error && <p role="alert" className="text-sm text-destructive">{stepUp.error.message}</p>}{notice && <p role="status" className="text-sm text-emerald-600">{notice}</p>}
        </div>
      </div>}
    </main>
  );
}
