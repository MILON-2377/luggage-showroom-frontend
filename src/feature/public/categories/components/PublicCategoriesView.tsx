"use client";

import { useState } from "react";

import { usePublicCategoriesFilters } from "../hooks/usePublicCategoriesFilters";
import { usePublicCategoriesQuery } from "../hooks/usePublicCategoriesQuery";
import { PublicCategoriesFilters } from "./PublicCategoriesFilters";
import { PublicCategoriesGrid } from "./PublicCategoriesGrid";
import { PublicCategoriesPagination } from "./PublicCategoriesPagination";
import {
  PublicCategoriesEmptyState,
  PublicCategoriesErrorState,
  PublicCategoriesLoadingState,
} from "./PublicCategoriesStates";
import { PublicCategoriesTree } from "./PublicCategoriesTree";

export interface PublicCategoriesViewProps {
  initialPageSize?: number;
}

export function PublicCategoriesView({
  initialPageSize = 20,
}: PublicCategoriesViewProps) {
  const [page, setPage] = useState(1);

  const query = usePublicCategoriesQuery({
    page,
    page_size: initialPageSize,
  });

  const items = query.data?.items ?? [];
  const pagination = query.data?.pagination;

  const filters = usePublicCategoriesFilters(items);

  if (query.isLoading) {
    return <PublicCategoriesLoadingState />;
  }

  if (query.error) {
    return (
      <PublicCategoriesErrorState
        message={query.error.message}
        onRetry={() => query.refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PublicCategoriesFilters
        searchQuery={filters.searchQuery}
        hasMediaOnly={filters.hasMediaOnly}
        viewMode={filters.viewMode}
        hasActiveFilters={filters.hasActiveFilters}
        visibleCount={filters.filteredItems.length}
        onSearchChange={filters.setSearchQuery}
        onToggleMediaOnly={() => filters.setHasMediaOnly((prev) => !prev)}
        onViewModeChange={filters.setViewMode}
        onExpandAll={filters.expandAll}
        onCollapseAll={filters.collapseAll}
        onReset={filters.resetFilters}
      />

      {filters.filteredItems.length === 0 ? (
        <PublicCategoriesEmptyState
          hasActiveFilters={filters.hasActiveFilters}
          onResetFilters={filters.resetFilters}
        />
      ) : filters.viewMode === "grid" ? (
        <PublicCategoriesGrid
          categories={filters.filteredItems}
          expandedIds={filters.expandedIds}
          onToggleExpand={filters.toggleExpanded}
        />
      ) : (
        <PublicCategoriesTree
          categories={filters.filteredItems}
          expandedIds={filters.expandedIds}
          onToggleExpand={filters.toggleExpanded}
        />
      )}

      {pagination ? (
        <PublicCategoriesPagination
          page={pagination.page}
          totalPages={pagination.total_pages}
          totalItems={pagination.total_items}
          hasPrevious={pagination.has_previous}
          hasNext={pagination.has_next}
          isFetching={query.isFetching}
          onPageChange={setPage}
        />
      ) : null}
    </div>
  );
}