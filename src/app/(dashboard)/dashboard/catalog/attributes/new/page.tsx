import { Suspense } from "react";

import { CreateAttributeView } from "@/src/feature/dashboard/catalog/components/attributes/CreateAttributeView";
import { CatalogSkeleton } from "@/src/feature/dashboard/catalog/components/shared";

export default function NewAttributePage() {
  return (
    <Suspense fallback={<CatalogSkeleton variant="form" rows={4} />}>
      <CreateAttributeView />
    </Suspense>
  );
}