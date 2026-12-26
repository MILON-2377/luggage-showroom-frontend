import "server-only";

import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";

import { ServiceUnavailableView } from "@/src/app/service-unavailable/service-unavailable-view";
import { DashboardShell } from "@/src/feature/layout";
import { getAdminSessionStatus } from "@/src/lib/api/server/get-admin-session";
import { AuthProvider } from "@/src/providers/AuthProvider";

async function GuardedDashboardContent({
  children,
}: {
  children: ReactNode;
}) {
  const status = await getAdminSessionStatus();

  if (status === "unauthenticated") {
    redirect("/login");
  }

  if (status === "unavailable") {
    return <ServiceUnavailableView />;
  }

  return (
    <AuthProvider>
      <DashboardShell>{children}</DashboardShell>
    </AuthProvider>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <GuardedDashboardContent>{children}</GuardedDashboardContent>
    </Suspense>
  );
}