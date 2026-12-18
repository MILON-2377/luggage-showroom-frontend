import type { PublicReviewItem } from "../types/review.types";

type PublicReviewCardProps = {
  review: PublicReviewItem;
};

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function PublicReviewCard({ review }: PublicReviewCardProps) {
  const clampedRating = Math.max(1, Math.min(5, Math.round(review.rating)));

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/40">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex gap-1 text-accent" aria-label={`${clampedRating} out of 5 stars`}>
            {Array.from({ length: clampedRating }).map((_, idx) => (
              <span key={idx} aria-hidden="true">
                ★
              </span>
            ))}
          </div>
          {review.is_featured && (
            <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
              Featured
            </span>
          )}
        </div>

        {review.title && (
          <h3 className="mb-2 text-sm font-semibold text-primary">
            {review.title}
          </h3>
        )}

        <p className="text-sm leading-7 text-secondary">{review.message}</p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
            {getInitials(review.reviewer_name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-primary">
              {review.reviewer_name}
            </p>
            <p className="truncate text-xs text-secondary">
              {review.company_name ?? "Verified Partner"}
            </p>
          </div>
        </div>

        {review.country && (
          <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-secondary">
            {review.country}
          </span>
        )}
      </div>
    </article>
  );
}