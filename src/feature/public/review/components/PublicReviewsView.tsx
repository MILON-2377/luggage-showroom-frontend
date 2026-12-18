"use client";

import { useState } from "react";

import { usePublicReviewsPage } from "../hooks/usePublicReviewsPage";
import { PublicReviewCard } from "./PublicReviewCard";
import { ReviewFilters } from "./ReviewFilters";
import { ReviewSubmissionModal } from "./ReviewSubmissionModal";
import { ReviewSummaryHeader } from "./ReviewSummaryHeader";

export function PublicReviewsView() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    items,
    pagination,
    summary,
    page,
    minRating,
    isLoading,
    error,
    setPage,
    handleMinRatingChange,
  } = usePublicReviewsPage();

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-5 py-16 md:px-8 md:py-24">
      <ReviewSummaryHeader
        summary={summary}
        onWriteReview={() => setIsModalOpen(true)}
      />

      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ReviewFilters
            minRating={minRating}
            onChange={handleMinRatingChange}
          />
          {pagination && (
            <p className="text-xs text-secondary">
              Page {pagination.page} of {Math.max(1, pagination.total_pages)}
            </p>
          )}
        </div>

        {error && (
          <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-600">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-64 animate-pulse rounded-2xl border border-border bg-surface/60"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-10 text-center">
            <p className="text-sm font-semibold text-primary">
              No reviews match this filter yet
            </p>
            <p className="mt-1 text-xs text-secondary">
              Try clearing the rating filter or be the first to write a review.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((review) => (
              <PublicReviewCard key={review.review_id} review={review} />
            ))}
          </div>
        )}

        {pagination && pagination.total_pages > 1 && (
          <div className="flex items-center justify-center gap-3 pt-4">
            <button
              type="button"
              disabled={!pagination.has_previous || isLoading}
              onClick={() => setPage(Math.max(1, page - 1))}
              className="rounded-full border border-border px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-primary disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={!pagination.has_next || isLoading}
              onClick={() => setPage(page + 1)}
              className="rounded-full border border-border px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-primary disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <ReviewSubmissionModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}