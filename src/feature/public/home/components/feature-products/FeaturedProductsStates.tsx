"use client";

import { Button } from "@/src/components/ui/button";

export function FeaturedProductsSkeleton() {
  return (
    <div className="flex gap-6 overflow-hidden pb-6 pt-2">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="flex min-w-[300px] flex-1 flex-col overflow-hidden rounded-t-full border border-[var(--border)] bg-[var(--surface)] sm:min-w-[340px] lg:min-w-[calc(25%-18px)]"
        >
          <div className="h-[380px] w-full animate-pulse rounded-t-[220px] bg-[var(--background)]/60" />
          <div className="space-y-3 p-7">
            <div className="h-3 w-28 animate-pulse rounded bg-[var(--background)]" />
            <div className="h-7 w-3/4 animate-pulse rounded bg-[var(--background)]" />
            <div className="h-10 w-full animate-pulse rounded bg-[var(--background)]" />
          </div>
        </div>
      ))}
    </div>
  );
}

interface FeaturedProductsEmptyProps {
  hasError: boolean;
  onRetry: () => void;
}

export function FeaturedProductsEmpty({
  hasError,
  onRetry,
}: FeaturedProductsEmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
      <p className="text-sm text-[var(--secondary)]">
        {hasError
          ? "Unable to load featured products right now."
          : "No featured products available at the moment."}
      </p>
      {hasError && (
        <Button
          type="button"
          variant="outline"
          onClick={onRetry}
          className="mt-4 rounded-full text-xs uppercase tracking-wider"
        >
          Retry
        </Button>
      )}
    </div>
  );
}