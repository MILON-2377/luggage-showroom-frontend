"use client";

import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";
import { useState } from "react";

import { usePublicReviewsPage } from "../hooks/usePublicReviewsPage";
import { PublicReviewCard } from "./PublicReviewCard";
import { ReviewFilters } from "./ReviewFilters";
import { ReviewSubmissionModal } from "./ReviewSubmissionModal";
import { ReviewSummaryHeader } from "./ReviewSummaryHeader";

export function PublicReviewsView() {
  const { t } = useLanguage();
  const copy = t.reviewsPage;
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
    <div className="bg-[#fbefdf] bg-[url('/footer/atelier.webp')] bg-size-[auto_200%] bg-center">
      <div className="mx-auto max-w-[1440px] space-y-10 px-5 py-10 md:px-10 md:py-16">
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
              <p className="text-sm text-[#644332]">
                {copy.page.replace("{page}", String(pagination.page)).replace("{total}", String(Math.max(1, pagination.total_pages)))}
              </p>
            )}
          </div>

          {error && (
            <div className="rounded-xl border border-[#aa4957]/40 bg-[#fff0ea] px-5 py-3 text-sm text-[#82162a]">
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
            <div className="rounded-2xl border border-[#c69355]/70 bg-[#fffcf6]/65 px-5 py-14 shadow-sm text-center">
              <p className="font-serif text-2xl text-[#731124]">
                {copy.emptyTitle}
              </p>
              <p className="mt-2 text-sm text-[#624b3d]">
                {copy.emptyDescription}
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
              <Button
                type="button"
                disabled={!pagination.has_previous || isLoading}
                onClick={() => setPage(Math.max(1, page - 1))}
                className="rounded-full border border-[#ba874d] bg-white/40 text-[#731124] hover:bg-[#fff6e7] disabled:opacity-40"
              >
                {copy.previous}
              </Button>
              <Button
                type="button"
                disabled={!pagination.has_next || isLoading}
                onClick={() => setPage(page + 1)}
                className="rounded-full border border-[#ba874d] bg-white/40 text-[#731124] hover:bg-[#fff6e7] disabled:opacity-40"
              >
                {copy.next}
              </Button>
            </div>
          )}
        </div>

        <ReviewSubmissionModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </div>
  );
}