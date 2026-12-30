"use client";

import { useMemo, useState } from "react";

import type { PublicProductCategoryTreeItemResponse } from "../types/public-categories.types";

export type CategoriesViewMode = "grid" | "tree";

function getThumbnailUrl(node: PublicProductCategoryTreeItemResponse): string | null {
  const thumb = node.media.find((m) => m.media_role === "thumbnail");
  return thumb?.url ?? node.media[0]?.url ?? null;
}

function matchesCategory(
  category: PublicProductCategoryTreeItemResponse,
  query: string,
  hasMediaOnly: boolean,
): boolean {
  const matchesMedia = !hasMediaOnly || Boolean(getThumbnailUrl(category));
  if (!matchesMedia) {
    return false;
  }

  if (!query) {
    return true;
  }

  const haystack = [category.name, category.slug, category.description ?? ""]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

function filterTree(
  nodes: PublicProductCategoryTreeItemResponse[],
  query: string,
  hasMediaOnly: boolean,
): PublicProductCategoryTreeItemResponse[] {
  if (!query && !hasMediaOnly) {
    return nodes;
  }

  return nodes.reduce<PublicProductCategoryTreeItemResponse[]>((acc, node) => {
    const filteredChildren = filterTree(node.children, query, hasMediaOnly);
    const selfMatches = matchesCategory(node, query, hasMediaOnly);

    if (selfMatches || filteredChildren.length > 0) {
      acc.push({
        ...node,
        children: filteredChildren,
      });
    }

    return acc;
  }, []);
}

export function countDescendants(node: PublicProductCategoryTreeItemResponse): number {
  return node.children.reduce(
    (sum, child) => sum + 1 + countDescendants(child),
    0,
  );
}

export function usePublicCategoriesFilters(
  items: PublicProductCategoryTreeItemResponse[],
) {
  const [searchQuery, setSearchQuery] = useState("");
  const [hasMediaOnly, setHasMediaOnly] = useState(false);
  const [viewMode, setViewMode] = useState<CategoriesViewMode>("grid");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(
    () => filterTree(items, normalizedQuery, hasMediaOnly),
    [items, normalizedQuery, hasMediaOnly],
  );

  const hasActiveFilters = normalizedQuery.length > 0 || hasMediaOnly;

  const toggleExpanded = (categoryId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    const visit = (nodes: PublicProductCategoryTreeItemResponse[]) => {
      for (const node of nodes) {
        if (node.children.length > 0) {
          next[node.category_id] = true;
          visit(node.children);
        }
      }
    };
    visit(filteredItems);
    setExpandedIds(next);
  };

  const collapseAll = () => {
    setExpandedIds({});
  };

  const resetFilters = () => {
    setSearchQuery("");
    setHasMediaOnly(false);
  };

  return {
    searchQuery,
    setSearchQuery,
    hasMediaOnly,
    setHasMediaOnly,
    viewMode,
    setViewMode,
    expandedIds,
    toggleExpanded,
    expandAll,
    collapseAll,
    resetFilters,
    filteredItems,
    hasActiveFilters,
  };
}