"use client";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

import type { AdminUserStatus } from "../../types/admin-accounts.types";

const STATUS_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "", label: "All statuses" },
  { value: "invited", label: "Invited" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "suspended", label: "Suspended" },
  { value: "locked", label: "Locked" },
  { value: "pending_verification", label: "Pending verification" },
];

export interface AdminAccountsFiltersProps {
  q: string;
  status: AdminUserStatus | undefined;
  role: string;
  onQueryChange: (value: string) => void;
  onStatusChange: (value: AdminUserStatus | undefined) => void;
  onRoleChange: (value: string) => void;
  onReset: () => void;
}

export function AdminAccountsFilters({
  q,
  status,
  role,
  onQueryChange,
  onStatusChange,
  onRoleChange,
  onReset,
}: AdminAccountsFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Input
        value={q}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search email or display name..."
        className="w-64"
        aria-label="Search admin accounts"
      />

      <select
        value={status ?? ""}
        onChange={(e) =>
          onStatusChange(
            e.target.value ? (e.target.value as AdminUserStatus) : undefined,
          )
        }
        className="h-11 rounded-md border border-border bg-background px-3 text-sm text-foreground"
        aria-label="Filter by status"
      >
        {STATUS_OPTIONS.map((opt) => (
          <option key={opt.value || "all"} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <Input
        value={role}
        onChange={(e) => onRoleChange(e.target.value)}
        placeholder="Role slug (e.g. super_admin)"
        className="w-52"
        aria-label="Filter by role slug"
      />

      <Button variant="outline" size="sm" onClick={onReset}>
        Reset
      </Button>
    </div>
  );
}
