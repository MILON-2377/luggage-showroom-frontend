import { Suspense } from "react";

import { AdminLoginPage } from "@/src/feature/auth/login/components/AdminLoginPage";
import { redirectIfAuthenticated } from "@/src/lib/api/server/redirect-if-authenticated";

type LoginRouteProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

async function LoginGate({ searchParams }: LoginRouteProps) {
  const { next } = await searchParams;

  await redirectIfAuthenticated(Array.isArray(next) ? next[0] : next);

  return <AdminLoginPage />;
}

export default function LoginRoute({ searchParams }: LoginRouteProps) {
  return (
    <Suspense fallback={null}>
      <LoginGate searchParams={searchParams} />
    </Suspense>
  );
}