import type { ReviewSummaryResponse } from "../types/review.types";

type ReviewSummaryHeaderProps = {
  summary: ReviewSummaryResponse | null;
  onWriteReview: () => void;
};

export function ReviewSummaryHeader({
  summary,
  onWriteReview,
}: ReviewSummaryHeaderProps) {
  const total = summary?.total_reviews ?? 0;
  const average = summary?.average_rating ?? null;

  return (
    <div className="grid gap-8 rounded-2xl border border-border bg-surface p-6 md:grid-cols-2 md:p-8">
      <div className="space-y-3">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Partner Reviews
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-primary md:text-4xl">
          Client Feedback &amp; Testimonials
        </h1>
        <p className="max-w-md text-sm leading-7 text-secondary">
          Read verified feedback from wholesale distributors, sourcing teams,
          and retail partners working with us.
        </p>

        <div className="flex flex-wrap items-center gap-5 pt-2">
          {total > 0 && average !== null && (
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-semibold text-primary">
                {average.toFixed(1)}
              </span>
              <div className="space-y-0.5">
                <div
                  className="flex gap-0.5 text-accent"
                  aria-label={`${average.toFixed(1)} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} aria-hidden="true">
                      {i < Math.round(average) ? "★" : "☆"}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-secondary">
                  Based on {total} approved {total === 1 ? "review" : "reviews"}
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onWriteReview}
            className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent"
          >
            Write a Review
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-center space-y-2.5">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = summary?.rating_counts?.[String(star)] ?? 0;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;

          return (
            <div key={star} className="flex items-center gap-3 text-xs">
              <span className="w-8 font-medium text-primary">{star} ★</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-border/60">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-10 text-right text-secondary">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}