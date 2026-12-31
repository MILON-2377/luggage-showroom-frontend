"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/src/providers";
import { useHomeClientReviews } from "../../hooks/useHomeClientReviews";
import {
  ReviewCarouselTrack,
  type ReviewCarouselHandle,
} from "./ReviewCarouselTrack";
import { ReviewControls } from "./ReviewControls";

export default function ClientReviews() {
  const { reviews } = useHomeClientReviews();
  const carouselRef = useRef<ReviewCarouselHandle | null>(null);
  const [index, setIndex] = useState(0);
  const { locale, t } = useLanguage();

  return (
    <section
      aria-labelledby="partner-reviews-title"
      className="relative isolate overflow-hidden bg-background py-12 text-[#700d19] md:py-20"
    >
      <div className="mx-auto grid max-w-[1480px] items-center gap-8 px-4 sm:px-8 lg:grid-cols-[32%_1fr] lg:gap-x-[4%] lg:gap-y-10 lg:px-14">
        <header className="text-center lg:self-end lg:text-left">
          <p className="flex items-center justify-center gap-5 font-serif text-xs uppercase tracking-[.21em] text-[#754518] before:h-px before:w-14 before:bg-[#bb8848] lg:justify-start lg:text-base">
            {t.reviewsPage.eyebrow}
          </p>
          <h2
            id="partner-reviews-title"
            className="mt-5 font-serif text-[clamp(2.6rem,5.25vw,4.9rem)] leading-[1.03] tracking-tight italic lg:mt-9"
          >
            {locale === "zh" ? (
              <>
                合作伙伴
                <br />
                怎么说
              </>
            ) : (
              <>
                What our <br />
                partners say.
              </>
            )}
          </h2>
        </header>
        <ReviewCarouselTrack
          ref={carouselRef}
          reviews={reviews}
          index={index}
          onIndex={setIndex}
        />
        <ReviewControls
          index={index}
          total={reviews.length}
          onPrev={() => carouselRef.current?.nudgeLeft()}
          onNext={() => carouselRef.current?.nudgeRight()}
        />
      </div>
    </section>
  );
}
