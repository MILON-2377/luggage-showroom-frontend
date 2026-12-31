"use client";

import Link from "next/link";

import { Box, ChevronDown } from "lucide-react";

import { countDescendants } from "../hooks/usePublicCategoriesFilters";
import type { PublicProductCategoryTreeItemResponse } from "../types/public-categories.types";

export const categoryStyles = {
  grid: "grid grid-cols-1 gap-6 min-[560px]:grid-cols-2 min-[800px]:grid-cols-3 min-[1024px]:grid-cols-4",
  frame:
    "relative flex min-w-0 flex-col overflow-hidden rounded-t-full border border-border bg-white",
  media:
    "relative grid aspect-[15/19] w-full place-items-center overflow-hidden bg-[#fbfaf7]",
  body: "flex flex-1 min-h-[162px] flex-col gap-2 px-5 py-4 wrap-anywhere",
};

export interface PublicCategoryCardProps {
  category: PublicProductCategoryTreeItemResponse;
  isExpanded: boolean;
  onToggleExpand: (categoryId: string) => void;
}

function getThumbnailUrl(
  node: PublicProductCategoryTreeItemResponse,
): string | null {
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
    <article className={categoryStyles.frame}>
      <Link
        href={productsHref}
        aria-label={category.name}
        className={categoryStyles.media}
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt={category.name}
            className="absolute inset-0 h-full w-full object-contain p-5 pt-12 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-105"
          />
        ) : (
          <Box
            className="size-16 text-accent/50"
            strokeWidth={1}
            aria-hidden="true"
          />
        )}
      </Link>
      <div className={categoryStyles.body}>
        {category.children.length > 0 ? (
          <button
            type="button"
            aria-expanded={isExpanded}
            className="flex min-h-6 items-center gap-1 self-start text-xs text-[#936127] hover:underline"
            onClick={() => onToggleExpand(category.category_id)}
          >
            {descendantCount}{" "}
            {descendantCount === 1 ? "sub-category" : "sub-categories"}
            <ChevronDown
              aria-hidden="true"
              className={isExpanded ? "size-4 rotate-180" : "size-4"}
            />
          </button>
        ) : (
          <span className="min-h-6 text-xs leading-6 text-[#936127]">
            Collection
          </span>
        )}
        <h3 className="font-serif text-xl leading-tight">
          <Link
            href={productsHref}
            className="hover:underline"
            title={category.description || category.slug}
          >
            {category.name}
          </Link>
        </h3>
        <Link
          href={productsHref}
          className="mt-auto flex min-h-10 items-center justify-center rounded-md border border-border bg-background px-2 text-center text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Browse products
        </Link>
        {isExpanded && category.children.length > 0 ? (
          <ul className="space-y-1.5 rounded-lg bg-muted/50 p-3 text-xs">
            {category.children.map((child) => (
              <li
                key={child.category_id}
                className="flex flex-wrap items-center justify-between gap-2"
              >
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
