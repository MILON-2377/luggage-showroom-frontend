"use client";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

import type { CategoriesViewMode } from "../hooks/usePublicCategoriesFilters";

export interface PublicCategoriesFiltersProps {
  searchQuery: string;
  hasMediaOnly: boolean;
  viewMode: CategoriesViewMode;
  hasActiveFilters: boolean;
  visibleCount: number;
  onSearchChange: (value: string) => void;
  onToggleMediaOnly: () => void;
  onViewModeChange: (mode: CategoriesViewMode) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  onReset: () => void;
}

export function PublicCategoriesFilters({
  searchQuery,
  hasMediaOnly,
  viewMode,
  hasActiveFilters,
  visibleCount,
  onSearchChange,
  onToggleMediaOnly,
  onViewModeChange,
  onExpandAll,
  onCollapseAll,
  onReset,
}: PublicCategoriesFiltersProps) {
  return (
    <section
      aria-label="Category filters"
      className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 md:flex-row md:items-center md:justify-between"
    >
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search categories, slugs, or descriptions..."
          className="sm:max-w-sm"
        />

        <Button
          type="button"
          size="sm"
          variant={hasMediaOnly ? "default" : "outline"}
          onClick={onToggleMediaOnly}
        >
          With media
        </Button>

        {hasActiveFilters ? (
          <Button type="button" size="sm" variant="ghost" onClick={onReset}>
            Reset
          </Button>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
        <span className="text-xs text-muted-foreground">
          {visibleCount} {visibleCount === 1 ? "category" : "categories"}
        </span>

        {viewMode === "tree" ? (
          <div className="flex items-center gap-1">
            <Button type="button" size="sm" variant="ghost" onClick={onExpandAll}>
              Expand
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={onCollapseAll}>
              Collapse
            </Button>
          </div>
        ) : null}

        <div className="inline-flex rounded-lg border border-border p-0.5">
          <Button
            type="button"
            size="sm"
            variant={viewMode === "grid" ? "secondary" : "ghost"}
            onClick={() => onViewModeChange("grid")}
          >
            Cards
          </Button>
          <Button
            type="button"
            size="sm"
            variant={viewMode === "tree" ? "secondary" : "ghost"}
            onClick={() => onViewModeChange("tree")}
          >
            Tree
          </Button>
        </div>
      </div>
    </section>
  );
}