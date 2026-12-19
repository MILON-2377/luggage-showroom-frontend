import { Button } from "@/src/components/ui/button";
import { Pencil } from "lucide-react";
import { useLanguage } from "@/src/providers";
import type { ReviewSummaryResponse } from "../types/review.types";

type ReviewSummaryHeaderProps = {
  summary: ReviewSummaryResponse | null;
  onWriteReview: () => void;
};

export function ReviewSummaryHeader({
  summary,
  onWriteReview,
}: ReviewSummaryHeaderProps) {
  const { t } = useLanguage();
  const copy = t.reviewsPage;
  const total = summary?.total_reviews ?? 0;
  const average = summary?.average_rating ?? null;

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[.85fr_1.15fr] xl:gap-14">
      <div className="space-y-4">
        <span className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[.28em] text-[#801327] before:h-px before:w-12 before:bg-[#bb8748]">
          {copy.eyebrow}
        </span>
        <h1 className="font-serif text-[clamp(2rem,5vw,4.5rem)] leading-[1.04] tracking-[-.045em] text-[#30190e]">
          {copy.title} <em className="block text-[#801327]">{copy.titleAccent}</em>
        </h1>
        <p className="max-w-lg leading-7 text-[#503b30]">
          {copy.description}
        </p>

        <div className="flex flex-wrap items-center gap-5 pt-2">
          <Button
            type="button"
            onClick={onWriteReview}
            className="rounded-full border border-[#d6ac62] bg-linear-to-b from-[#90162d] to-[#570717] px-7 text-base text-[#fff6e9] shadow-[0_6px_14px_#63311130] hover:brightness-110 motion-safe:transition motion-safe:hover:-translate-y-0.5"
          >
            <Pencil aria-hidden /> {copy.write}
          </Button>
        </div>
      </div>

      <div className="rounded-3xl border-2 border-[#35070d] bg-[#510f19] bg-[url('/reviews/burgundy-leather.webp')] bg-cover bg-center p-[9px] text-[#fff4df] shadow-[inset_0_2px_3px_#ffcc9966,inset_0_-4px_5px_#18000499,0_14px_24px_-10px_#51220580]">
        <div className="relative flex flex-col gap-6 rounded-2xl bg-linear-to-br from-[#ffcfab10] via-[#47091a25] to-[#20000840] p-5 shadow-[0_0_3px_2px_#230006aa,inset_0_1px_5px_#140003b3] sm:flex-row sm:p-8 lg:px-5 xl:p-9">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible drop-shadow-[0_1px_1px_#180003]">
            <rect width="100%" height="100%" rx="16" fill="none" stroke="#dcaa60" strokeWidth="1.5" strokeDasharray="7 4" strokeLinecap="round" />
          </svg>
          {total > 0 && average !== null && (
            <div className="flex shrink-0 flex-col items-center justify-center gap-2 border-[#f5cd86]/50 text-center sm:w-[34%] sm:border-r sm:pr-5">
              <span className="font-serif text-6xl leading-none tracking-tight xl:text-8xl">
                {average.toFixed(1)}
              </span>
              <div className="space-y-0.5">
                <div
                  className="flex justify-center gap-0.5 text-xl text-[#f3c76e] xl:text-2xl"
                  aria-label={`${average.toFixed(1)} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} aria-hidden="true">
                      {i < Math.round(average) ? "★" : "☆"}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-sm text-[#fff1dd]">
                  {copy.based.replace("{total}", String(total)).replace("{reviewLabel}", total === 1 ? copy.review : copy.reviews)}
                </p>
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = summary?.rating_counts?.[String(star)] ?? 0;
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;

              return (
                <div key={star} className="flex items-center gap-3 text-sm sm:text-base">
                  <span className="w-8 whitespace-nowrap font-medium">{star} ★</span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#ffd7ce]/15 shadow-[inset_0_2px_3px_#23000680]">
                    <div
                      className="h-full rounded-full bg-linear-to-b from-[#ffe098] to-[#bc8139] motion-safe:transition-[width] duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="min-w-6 text-right tabular-nums">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}