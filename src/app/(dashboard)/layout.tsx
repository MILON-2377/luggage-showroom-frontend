import "server-only";

import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";

import { DashboardShell } from "@/src/feature/layout";
import { getAccessToken } from "@/src/lib/api/server/get-access-token";
import { AuthProvider } from "@/src/providers/AuthProvider";

async function GuardedDashboardContent({
  children,
}: {
  children: ReactNode;
}) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    redirect("/login");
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
