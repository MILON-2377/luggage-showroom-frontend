import { Suspense } from "react";

import { EditAttributeView } from "@/src/feature/dashboard/catalog/components/attributes/EditAttributeView";
import { CatalogSkeleton } from "@/src/feature/dashboard/catalog/components/shared";
import { CatalogPermissionGate } from "@/src/feature/dashboard/catalog/components/shared/CatalogPermissionGate";

type EditAttributePageProps = {
  params: Promise<{ id: string }>;
};

async function EditAttributeContent({ params }: EditAttributePageProps) {
  const { id } = await params;

  return <CatalogPermissionGate permissions={["attributes:read", "attributes:update"]}><EditAttributeView attributeId={decodeURIComponent(id)} /></CatalogPermissionGate>;
}

export default function EditAttributePage({ params }: EditAttributePageProps) {
  return (
    <Suspense fallback={<CatalogSkeleton variant="form" rows={4} />}>
      <EditAttributeContent params={params} />
    </Suspense>
  );
}
