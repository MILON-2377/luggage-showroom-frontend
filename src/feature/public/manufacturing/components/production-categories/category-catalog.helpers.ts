import type { ProductPhoto, ProductionGroup } from "../../types/manufacturing.types";
import type { PublicProductCategoryTreeItem } from "../../types/category.types";

export const PRODUCTION_GROUPS: ProductionGroup[] = ["bags", "cases", "pet"];

export interface CategoryCatalogItem extends ProductPhoto {
  description: string | null;
  slug: string;
  childrenCount: number;
  group: ProductionGroup | null;
  hasMedia: boolean;
}

const PREFERRED_MEDIA_ROLES = ["COVER", "THUMBNAIL", "BANNER", "GALLERY", "ICON"];

export function pickCategoryImage(category: PublicProductCategoryTreeItem): string | null {
  for (const role of PREFERRED_MEDIA_ROLES) {
    const match = category.media.find(
      (item) => item.media_role.toUpperCase() === role && Boolean(item.url),
    );
    if (match) return match.url;
  }
  return category.media.find((item) => Boolean(item.url))?.url ?? null;
}

export function flattenCategories(
  items: PublicProductCategoryTreeItem[],
): PublicProductCategoryTreeItem[] {
  const result: PublicProductCategoryTreeItem[] = [];
  for (const item of items) {
    result.push(item);
    if (item.children?.length) {
      result.push(...flattenCategories(item.children));
    }
  }
  return result;
}

export function inferGroup(category: PublicProductCategoryTreeItem): ProductionGroup | null {
  const haystack = `${category.slug} ${category.name}`.toLowerCase();
  if (haystack.includes("pet")) return "pet";
  if (haystack.includes("case")) return "cases";
  if (haystack.includes("bag") || haystack.includes("luggage")) return "bags";
  return null;
}

export function mapCategoriesToCatalogItems(
  categories: PublicProductCategoryTreeItem[],
  names: Record<string, string>,
  copyItems: Record<string, { name: string; description: string }>,
): CategoryCatalogItem[] {
  return categories.map((cat) => {
    const id = cat.category_id;
    const imageUrl = pickCategoryImage(cat);
    return {
      id,
      src: imageUrl ?? "",
      categoryIds: [id],
      kind: "reference",
      name: names[id] ?? copyItems[id]?.name ?? cat.name,
      description: cat.description ?? copyItems[id]?.description ?? null,
      slug: cat.slug,
      childrenCount: cat.children?.length ?? 0,
      group: inferGroup(cat),
      hasMedia: Boolean(imageUrl),
    };
  });
}