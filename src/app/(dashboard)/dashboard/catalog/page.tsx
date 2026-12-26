import { Suspense } from "react";

import { CatalogOverviewSection } from "@/src/feature/dashboard/catalog/components/overview";
import { CatalogPermissionGate } from "@/src/feature/dashboard/catalog/components/shared/CatalogPermissionGate";

function CatalogOverviewFallback() {
  return (
    <section aria-label="Catalog overview" className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-xl border border-border bg-muted/40"
          />
        ))}
      </div>
    </section>
  );
}

export default function CatalogOverviewPage() {
  return (
    <Suspense fallback={<CatalogOverviewFallback />}>
      <CatalogPermissionGate permissions={["products:read", "categories:read", "attributes:read"]}><CatalogOverviewSection /></CatalogPermissionGate>
    </Suspense>
  );
}
