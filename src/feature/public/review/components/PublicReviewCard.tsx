import { useLanguage } from "@/src/providers";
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
  const { t } = useLanguage();
  const copy = t.reviewsPage;
  const clampedRating = Math.max(1, Math.min(5, Math.round(review.rating)));

  return (
    <article className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[#c39455] bg-[#fffcf5]/65 p-5 text-[#321b13] shadow-[inset_0_1px_2px_white,0_8px_18px_-12px_#74432377] [overflow-wrap:anywhere] hover:border-[#9d672b] motion-safe:transition motion-safe:hover:-translate-y-1 xl:p-7">
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span aria-hidden="true" className="h-8 font-serif text-6xl leading-none text-[#811329]">“</span>
          <div className="order-last ml-auto flex text-lg leading-none text-[#ae7121] xl:gap-0.5 xl:text-xl" aria-label={`${clampedRating} out of 5 stars`}>
            {Array.from({ length: clampedRating }).map((_, idx) => (
              <span key={idx} aria-hidden="true">
                ★
              </span>
            ))}
          </div>
          {review.is_featured && (
            <span className="bg-linear-to-b from-[#ffdf98] to-[#d19943] px-3 py-1 text-[10px] font-bold uppercase tracking-widest [clip-path:polygon(0_0,100%_0,94%_50%,100%_100%,0_100%,6%_50%)]">
              {copy.featured}
            </span>
          )}
        </div>

        {review.title && (
          <h3 className="mb-3 font-serif text-2xl leading-tight tracking-tight xl:text-[1.7rem]">
            {review.title}
          </h3>
        )}

        <p className="leading-7 text-[#493326]">{review.message}</p>
      </div>

      <div className="mt-6 flex items-center flex-wrap justify-between gap-3 border-t border-[#c39455]/60 pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#91152e] to-[#560710] font-serif text-sm font-semibold text-white">
            {getInitials(review.reviewer_name)}
          </div>
          <div className="min-w-0 border-l border-[#c39455] pl-3">
            <p className="text-sm font-semibold">
              {review.reviewer_name}
            </p>
            <p className="text-sm text-[#674631]">
              {review.company_name ?? copy.verified}
            </p>
          </div>
        </div>

        {review.country && (
          <span className="text-xs font-medium text-[#765239]">
            {review.country}
          </span>
        )}
      </div>
    </article>
  );
}