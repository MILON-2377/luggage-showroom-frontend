"use client";

import type { PublicProductCategoryTreeItemResponse } from "../types/public-categories.types";
import { PublicCategoryCard } from "./PublicCategoryCard";

export interface PublicCategoriesGridProps {
  categories: PublicProductCategoryTreeItemResponse[];
  expandedIds: Record<string, boolean>;
  onToggleExpand: (categoryId: string) => void;
}

export function PublicCategoriesGrid({
  categories,
  expandedIds,
  onToggleExpand,
}: PublicCategoriesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <PublicCategoryCard
          key={category.category_id}
          category={category}
          isExpanded={Boolean(expandedIds[category.category_id])}
          onToggleExpand={onToggleExpand}
        />
      ))}
    </div>
  );
}