"use client";

import Link from "next/link";

import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

import type { PublicProductCategoryTreeItemResponse } from "../types/public-categories.types";

export interface PublicCategoriesTreeProps {
  categories: PublicProductCategoryTreeItemResponse[];
  expandedIds: Record<string, boolean>;
  onToggleExpand: (categoryId: string) => void;
  depth?: number;
}

function getThumbnailUrl(node: PublicProductCategoryTreeItemResponse): string | null {
  const thumb = node.media.find((m) => m.media_role === "thumbnail");
  return thumb?.url ?? node.media[0]?.url ?? null;
}

export function PublicCategoriesTree({
  categories,
  expandedIds,
  onToggleExpand,
  depth = 0,
}: PublicCategoriesTreeProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <ul className={depth === 0 ? "space-y-3" : "mt-3 space-y-2 border-l border-border pl-4"}>
      {categories.map((category) => {
        const previewUrl = getThumbnailUrl(category);
        const hasChildren = category.children.length > 0;
        const isExpanded = Boolean(expandedIds[category.category_id]);

        return (
          <li key={category.category_id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt={category.name}
                    className="h-12 w-12 shrink-0 rounded-lg border border-border object-cover"
                  />
                ) : null}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/products?category_id=${encodeURIComponent(category.category_id)}`}
                      className="text-base font-medium hover:underline"
                    >
                      {category.name}
                    </Link>
                    <Badge variant="outline">{category.slug}</Badge>
                  </div>
                  {category.description ? (
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  ) : null}
                </div>
              </div>

              {hasChildren ? (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => onToggleExpand(category.category_id)}
                >
                  {isExpanded ? "Collapse" : `Expand (${category.children.length})`}
                </Button>
              ) : null}
            </div>

            {hasChildren && isExpanded ? (
              <PublicCategoriesTree
                categories={category.children}
                expandedIds={expandedIds}
                onToggleExpand={onToggleExpand}
                depth={depth + 1}
              />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}