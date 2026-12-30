import { CategoriesListView } from "@/src/feature/dashboard/catalog/components/categories/CategoriesListView";
import { CatalogPermissionGate } from "@/src/feature/dashboard/catalog/components/shared/CatalogPermissionGate";

export default function CategoriesPage() {
  return <CatalogPermissionGate permissions={["categories:read"]}><CategoriesListView /></CatalogPermissionGate>;
}
