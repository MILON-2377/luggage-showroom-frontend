import { CreateCategoryView } from "@/src/feature/dashboard/catalog/components/categories/CreateCategoryView";
import { CatalogPermissionGate } from "@/src/feature/dashboard/catalog/components/shared/CatalogPermissionGate";

export default function NewCategoryPage() {
  return <CatalogPermissionGate permissions={["categories:create"]}><CreateCategoryView /></CatalogPermissionGate>;
}
