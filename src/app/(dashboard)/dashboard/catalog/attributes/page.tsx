import { Suspense } from "react";

import { AttributesListView } from "@/src/feature/dashboard/catalog/components/attributes/AttributesListView";
import { CatalogSkeleton } from "@/src/feature/dashboard/catalog/components/shared";

export default function AttributesPage() {
  return (
    <Suspense fallback={<CatalogSkeleton variant="table" rows={6} />}>
      <AttributesListView />
    </Suspense>
  );
}