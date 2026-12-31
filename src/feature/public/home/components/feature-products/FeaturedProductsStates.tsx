"use client";

import "./FeaturedArch.css";

import { Button } from "@/src/components/ui/button";

export function FeaturedProductsSkeleton() {
  return (
    <div aria-busy="true" className="flex gap-6 overflow-hidden pb-6 pt-2">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div key={idx} aria-hidden="true" className="cc-home-skeleton">
          <div className="cc-home-photo" />
          <div className="cc-home-lines">
            <i />
            <i />
            <i />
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
