"use client";

import type { ReactNode } from "react";
import { useAuth } from "@/src/providers/AuthProvider";

export function CatalogPermissionGate({ permissions, children }: { permissions: readonly string[]; children: ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div role="status" className="p-6 text-sm text-muted-foreground">Checking catalog access…</div>;
  if (!user || (!user.roles.includes("super_admin") && permissions.some((permission) => !user.permissions.includes(permission)))) {
    return <p role="alert" className="m-6 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">You do not have permission to access this catalog section.</p>;
  }
  return children;
}
