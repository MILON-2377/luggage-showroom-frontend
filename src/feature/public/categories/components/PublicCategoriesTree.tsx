"use client";

import Link from "next/link";

import { ChevronDown, CornerDownRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";

import type { PublicProductCategoryTreeItemResponse } from "../types/public-categories.types";

export interface PublicCategoriesTreeProps {
  categories: PublicProductCategoryTreeItemResponse[];
  expandedIds: Record<string, boolean>;
  onToggleExpand: (categoryId: string) => void;
  depth?: number;
}

function getThumbnailUrl(
  node: PublicProductCategoryTreeItemResponse,
): string | null {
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

  const root = depth === 0;
  return (
    <ul
      className={
        root
          ? "space-y-5"
          : "mt-5 space-y-3 border-l border-[#d2a769] pl-2 sm:pl-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-300"
      }
    >
      {categories.map((category, index) => {
        const previewUrl = getThumbnailUrl(category);
        const hasChildren = category.children.length > 0;
        const isExpanded = Boolean(expandedIds[category.category_id]);

        return (
          <li
            key={category.category_id}
            className={
              root
                ? "relative isolate rounded-[20px] border border-[#470b18] bg-[#580e21] bg-[url('/reviews/burgundy-leather.webp')] bg-size-[920px] p-5 text-white shadow-[inset_0_2px_4px_#ffffff45,0_4px_0_#390b16,0_14px_24px_-15px_#39101799] before:pointer-events-none before:absolute before:inset-2 before:rounded-[13px] before:border before:border-dashed before:border-[#e7be7a]/75 sm:p-7"
                : "relative rounded-xl border border-[#cfb184] bg-linear-to-br from-[#fffdf8] to-[#f3e6cd] p-3 text-[#641627] shadow-[0_3px_0_#bd9965] sm:p-5"
            }
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-3 sm:gap-5">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt={category.name}
                    className="size-11 shrink-0 rounded-xl border border-[#ddb877] bg-white object-contain sm:size-14"
                  />
                ) : root ? (
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-[#fff0bb] bg-linear-to-br from-[#fff3ca] via-[#e9bc74] to-[#b77e37] font-serif text-lg font-bold italic text-[#53131d] shadow-[0_3px_0_#92542a,0_7px_12px_#18040580] sm:size-14 sm:text-2xl"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                ) : (
                  <CornerDownRight
                    aria-hidden="true"
                    className="mt-1 hidden size-5 shrink-0 text-[#946027] sm:block"
                  />
                )}
                <div className="min-w-0 space-y-2 font-bold wrap-anywhere">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/products?category_id=${encodeURIComponent(category.category_id)}`}
                      className={
                        root
                          ? "font-serif text-xl leading-tight underline-offset-4 hover:underline sm:text-2xl"
                          : "font-serif text-lg leading-tight underline-offset-4 hover:underline sm:text-xl"
                      }
                    >
                      {category.name}
                    </Link>
                    <span className="max-w-full rounded-full border border-current/30 px-2.5 py-1 text-xs leading-tight">
                      {category.slug}
                    </span>
                  </div>
                  {category.description ? (
                    <p
                      className={
                        root
                          ? "text-sm leading-relaxed text-white"
                          : "text-sm leading-relaxed text-[#675247]"
                      }
                    >
                      {category.description}
                    </p>
                  ) : null}
                </div>
              </div>

              {hasChildren ? (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-expanded={isExpanded}
                  className="h-10 shrink-0 rounded-full border border-[#dfb976] bg-linear-to-b from-[#fff0c7] to-[#e2b76f] px-4 font-bold text-[#501325] shadow-[0_3px_0_#925128] hover:text-[#401120] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current motion-safe:hover:-translate-y-0.5"
                  onClick={() => onToggleExpand(category.category_id)}
                >
                  {isExpanded
                    ? "Collapse"
                    : `Expand (${category.children.length})`}
                  <ChevronDown
                    aria-hidden="true"
                    className={
                      isExpanded
                        ? "rotate-180 motion-safe:transition-transform"
                        : "motion-safe:transition-transform"
                    }
                  />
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
