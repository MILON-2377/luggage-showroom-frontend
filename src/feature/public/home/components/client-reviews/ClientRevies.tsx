"use client";

import Link from "next/link";
import { useRef } from "react";

import { useHomeClientReviews } from "../../hooks/useHomeClientReviews";
import {
  ReviewCarouselTrack,
  type ReviewCarouselHandle,
} from "./ReviewCarouselTrack";
import { ReviewControls } from "./ReviewControls";

export default function ClientReviews() {
  const { reviews, summary } = useHomeClientReviews();
  const carouselRef = useRef<ReviewCarouselHandle | null>(null);

  return (
    <section className="overflow-hidden bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* ...header... */}

        <ReviewCarouselTrack ref={carouselRef} reviews={reviews} />

        <ReviewControls
          onPrev={() => carouselRef.current?.nudgeLeft()}
          onNext={() => carouselRef.current?.nudgeRight()}
        />

        {/* ...footer CTA... */}
      </div>
    </section>
  );
}