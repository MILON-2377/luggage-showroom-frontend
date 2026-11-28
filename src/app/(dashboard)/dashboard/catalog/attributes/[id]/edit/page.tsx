import { Suspense } from "react";

import { EditAttributeView } from "@/src/feature/dashboard/catalog/components/attributes/EditAttributeView";
import { CatalogSkeleton } from "@/src/feature/dashboard/catalog/components/shared";

type EditAttributePageProps = {
  params: Promise<{ id: string }>;
};

async function EditAttributeContent({ params }: EditAttributePageProps) {
  const { id } = await params;

  return <EditAttributeView attributeId={decodeURIComponent(id)} />;
}

export default function EditAttributePage({ params }: EditAttributePageProps) {
  return (
    <Suspense fallback={<CatalogSkeleton variant="form" rows={4} />}>
      <EditAttributeContent params={params} />
    </Suspense>
  );
}