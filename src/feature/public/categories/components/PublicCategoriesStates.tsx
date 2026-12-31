"use client";

import { Button } from "@/src/components/ui/button";

import { categoryStyles } from "./PublicCategoryCard";

export function PublicCategoriesLoadingState() {
  return (
    <div
      role="status"
      aria-label="Loading categories"
      aria-busy="true"
      className="space-y-6"
    >
      <div
        aria-hidden="true"
        className="flex h-[126px] items-center justify-between rounded-xl border border-border bg-white p-4 motion-safe:animate-pulse sm:h-[102px] md:h-[78px]"
      >
        <div className="h-10 w-2/5 rounded bg-muted" />
        <div className="h-10 w-32 rounded bg-muted" />
      </div>
      <div className={categoryStyles.grid}>
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} aria-hidden="true" className={categoryStyles.frame}>
            <div className={categoryStyles.media} />
            <div className={categoryStyles.body}>
              <span className="h-3 w-[46%] rounded bg-[#f4f1e9]" />
              <span className="h-7 w-3/4 rounded bg-[#f4f1e9]" />
              <span className="mt-auto h-10 rounded bg-[#f4f1e9]" />
            </div>
            <div className="pointer-events-none absolute inset-0 [transform:translateX(100%)] bg-[linear-gradient(110deg,transparent_24%,#e4d8bf38_42%,#ffffffcf_52%,transparent_74%)] motion-safe:animate-in motion-safe:slide-in-from-left-full motion-safe:duration-[1700ms] motion-safe:ease-in-out motion-safe:repeat-infinite motion-reduce:hidden" />
          </div>
        ))}
      </div>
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
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onResetFilters}
        >
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}
