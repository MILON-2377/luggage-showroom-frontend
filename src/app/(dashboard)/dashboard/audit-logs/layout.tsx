import "server-only";

import { Suspense } from "react";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { ServiceUnavailableView } from "@/src/app/service-unavailable/service-unavailable-view";
import { getAdminSessionSnapshot } from "@/src/lib/api/server/get-admin-session";

export const instant = false;

async function AdminAuditLogsAccessGate({ children }: { children: ReactNode }) {
  const session = await getAdminSessionSnapshot();
  if (session.status === "unauthenticated") redirect("/login");
  if (session.status === "unavailable") return <ServiceUnavailableView />;
  if (!session.roleSlugs.includes("super_admin")) redirect("/dashboard");
  return children;
}

export default function AdminAuditLogsLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div role="status" className="p-6 text-sm text-muted-foreground">Checking administrator access…</div>}>
      <AdminAuditLogsAccessGate>{children}</AdminAuditLogsAccessGate>
    </Suspense>
  );
}
