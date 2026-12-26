import { CreateProductView } from "@/src/feature/dashboard/catalog/components/products";
import { CatalogPermissionGate } from "@/src/feature/dashboard/catalog/components/shared/CatalogPermissionGate";

export default function NewCatalogProductPage() {
  return <CatalogPermissionGate permissions={["products:create", "categories:read"]}><CreateProductView /></CatalogPermissionGate>;
}
