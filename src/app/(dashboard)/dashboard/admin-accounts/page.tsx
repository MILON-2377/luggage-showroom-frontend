import { Suspense } from "react";

import { AdminAccountsDashboard } from "@/src/feature/dashboard/admin-accounts";

export default function AdminAccountsPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-md border border-border p-6 text-sm text-muted-foreground">
          Loading admin accounts...
        </div>
      }
    >
      <AdminAccountsDashboard />
    </Suspense>
  );
}