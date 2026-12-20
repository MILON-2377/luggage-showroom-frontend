import { useLanguage } from "@/src/providers";
import type { HomeReviewItem } from "../../types/client-reviews.types";
import { getReviewerInitials } from "../../utils/review.utils";

export function ReviewCard({ review }: { review: HomeReviewItem }) {
  const clampedRating = Math.max(1, Math.min(5, Math.round(review.rating)));
  const { t } = useLanguage();
  return (
    <article className="relative flex h-full flex-col bg-[#fff7e9] bg-[url('/footer/atelier.webp')] bg-size-[auto_210%] bg-center px-[7%] pt-[4%] pb-[9%] font-serif text-[#371d10] shadow-lg [overflow-wrap:anywhere]">
      <div className="flex items-center gap-4">
        <span aria-hidden className="h-[.57em] text-[clamp(4rem,8vw,7rem)] leading-none text-[#740c17]">“</span>
        <span role="img" aria-label={t.reviewsPage.stars.replace("{rating}", String(clampedRating))}
          className="bg-linear-to-b from-[#985209] via-[#f2bd55] to-[#804309] bg-clip-text text-[clamp(1.25rem,2.4vw,2rem)] tracking-wider text-transparent drop-shadow-xs">
          {"★".repeat(clampedRating)}
        </span>
        <div aria-hidden className="ml-auto aspect-square w-[13%] min-w-10 -rotate-6 rounded-full bg-[url('/footer/atelier.webp')] bg-size-[1800%_auto] bg-position-[50%_5.1%] shadow-lg" />
      </div>
      <p className="my-6 flex min-h-[3.6em] flex-1 items-center text-[clamp(1.22rem,2.25vw,2.05rem)] leading-[1.25] sm:mb-9">{review.message}</p>
      <div className="flex items-center gap-3 border-t border-[#bb8a4c] pt-5 pl-[3%] sm:gap-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#4d030a] via-[#810d18] to-[#58040c] text-lg text-[#fff6dd] italic sm:size-16 sm:text-2xl">
          {getReviewerInitials(review.reviewer_name)}
        </span>
        <div className="min-w-0 pr-[5%] text-sm sm:text-lg">
          <h3 className="text-lg font-semibold sm:text-2xl">{review.reviewer_name}</h3>
          {review.title && <p>{review.title}</p>}
          <p>{review.company_name ?? t.reviewsPage.verified}{review.country && <> · {review.country}</>}</p>
        </div>
      </div>
    </article>
  );
}
