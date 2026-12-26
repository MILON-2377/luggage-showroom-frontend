"use client";

import Link from "next/link";

import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

import { countDescendants } from "../hooks/usePublicCategoriesFilters";
import type { PublicProductCategoryTreeItemResponse } from "../types/public-categories.types";

export interface PublicCategoryCardProps {
  category: PublicProductCategoryTreeItemResponse;
  isExpanded: boolean;
  onToggleExpand: (categoryId: string) => void;
}

function getThumbnailUrl(node: PublicProductCategoryTreeItemResponse): string | null {
  const thumb = node.media.find((m) => m.media_role === "thumbnail");
  return thumb?.url ?? node.media[0]?.url ?? null;
}

export function PublicCategoryCard({
  category,
  isExpanded,
  onToggleExpand,
}: PublicCategoryCardProps) {
  const previewUrl = getThumbnailUrl(category);
  const descendantCount = countDescendants(category);
  const productsHref = `/products?category_id=${encodeURIComponent(category.category_id)}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25">
      <Link href={productsHref} className="group block aspect-[16/10] w-full overflow-hidden bg-muted">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt={category.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {category.slug}
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <Link
              href={productsHref}
              className="text-base font-semibold leading-snug hover:underline"
            >
              {category.name}
            </Link>
            {descendantCount > 0 ? (
              <Badge variant="secondary" className="shrink-0">
                {descendantCount} sub
              </Badge>
            ) : null}
          </div>

          <p className="font-mono text-[11px] text-muted-foreground">{category.slug}</p>

          {category.description ? (
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {category.description}
            </p>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/60">
          <Link
            href={productsHref}
            className="text-xs font-medium text-primary hover:underline"
          >
            Browse products
          </Link>

          {category.children.length > 0 ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onToggleExpand(category.category_id)}
            >
              {isExpanded ? "Hide subcategories" : "Subcategories"}
            </Button>
          ) : null}
        </div>

        {isExpanded && category.children.length > 0 ? (
          <ul className="space-y-1.5 rounded-lg bg-muted/50 p-3 text-xs">
            {category.children.map((child) => (
              <li key={child.category_id} className="flex items-center justify-between gap-2">
                <Link
                  href={`/products?category_id=${encodeURIComponent(child.category_id)}`}
                  className="font-medium hover:underline"
                >
                  {child.name}
                </Link>
                <span className="text-muted-foreground">{child.slug}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}