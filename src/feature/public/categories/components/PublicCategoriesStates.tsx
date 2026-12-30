"use client";

import { Button } from "@/src/components/ui/button";

export function PublicCategoriesLoadingState() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-64 animate-pulse rounded-xl border border-border bg-muted/60"
        />
      ))}
    </div>
  );
}

export function PublicCategoriesErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-destructive/50 bg-destructive/10 p-6 text-sm text-destructive space-y-3"
    >
      <p className="font-medium">{message || "Failed to load categories."}</p>
      <Button type="button" variant="outline" size="sm" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}

export function PublicCategoriesEmptyState({
  hasActiveFilters,
  onResetFilters,
}: {
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/50 p-10 text-center space-y-3">
      <p className="text-sm text-muted-foreground">
        {hasActiveFilters
          ? "No categories match your current filters."
          : "No product categories available."}
      </p>
      {hasActiveFilters ? (
        <Button type="button" variant="outline" size="sm" onClick={onResetFilters}>
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}