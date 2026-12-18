import type { HomeReviewItem } from "../../types/client-reviews.types";
import { getReviewerInitials } from "../../utils/review.utils";

type ReviewCardProps = {
  review: HomeReviewItem;
};

export function ReviewCard({ review }: ReviewCardProps) {
  const clampedRating = Math.max(1, Math.min(5, Math.round(review.rating)));

  return (
    <article className="flex h-full min-h-[340px] w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-primary/40 sm:w-[360px] md:w-[390px] md:p-8">
      <div>
        <div className="mb-6 font-serif text-6xl leading-none text-accent">
          “
        </div>

        <div className="mb-5 flex gap-1 text-accent" aria-label={`${clampedRating} out of 5 stars`}>
          {Array.from({ length: clampedRating }).map((_, idx) => (
            <span key={idx} className="text-base" aria-hidden="true">
              ★
            </span>
          ))}
        </div>

        <p className="text-sm leading-8 text-secondary">{review.message}</p>
      </div>

      <div className="mt-8 border-t border-border pt-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
            {getReviewerInitials(review.reviewer_name)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-primary">
              {review.reviewer_name}
            </h3>
            {review.title && (
              <p className="mt-1 truncate text-xs text-secondary">
                {review.title}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          <span className="truncate text-xs font-medium text-primary">
            {review.company_name ?? "Verified Partner"}
          </span>

          {review.country && (
            <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-secondary">
              {review.country}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}