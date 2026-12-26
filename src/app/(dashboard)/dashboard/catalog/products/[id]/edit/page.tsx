import { Suspense } from "react";

import { EditProductView } from "@/src/feature/dashboard/catalog/components/products";
import { CatalogSkeleton } from "@/src/feature/dashboard/catalog/components/shared";
import { CatalogPermissionGate } from "@/src/feature/dashboard/catalog/components/shared/CatalogPermissionGate";

type EditCatalogProductPageProps = {
    params: Promise<{
        id: string;
    }>;
};

async function EditProductContent({ params }: EditCatalogProductPageProps) {
    const { id } = await params;
    return <CatalogPermissionGate permissions={["products:read", "products:update", "categories:read"]}><EditProductView productId={id} /></CatalogPermissionGate>;
}

export default function EditCatalogProductPage({
    params,
}: EditCatalogProductPageProps) {
    return (
        <Suspense fallback={<CatalogSkeleton variant="form" rows={6} />}>
            <EditProductContent params={params} />
        </Suspense>
    );
}
