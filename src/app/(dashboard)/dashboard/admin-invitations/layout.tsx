import "server-only";

import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { ServiceUnavailableView } from "@/src/app/service-unavailable/service-unavailable-view";
import { getAdminSessionSnapshot } from "@/src/lib/api/server/get-admin-session";

export const instant = false;

export default async function AdminInvitationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAdminSessionSnapshot();

  if (session.status === "unauthenticated") {
    redirect("/login");
  }

  if (session.status === "unavailable") {
    return <ServiceUnavailableView />;
  }

  if (!session.roleSlugs.includes("super_admin")) {
    redirect("/dashboard");
  }

  return children;
}
