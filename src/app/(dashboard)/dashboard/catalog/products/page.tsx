import { ProductsListView } from "@/src/feature/dashboard/catalog/components/products";
import { CatalogPermissionGate } from "@/src/feature/dashboard/catalog/components/shared/CatalogPermissionGate";

export default function CatalogProductsPage() {
  return <CatalogPermissionGate permissions={["products:read"]}><ProductsListView /></CatalogPermissionGate>;
}
