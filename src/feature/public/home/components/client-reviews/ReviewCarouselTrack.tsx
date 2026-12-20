"use client";

import { useEffect, useImperativeHandle, useState, type Ref } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { HomeReviewItem } from "../../types/client-reviews.types";
import { ReviewCard } from "./ReviewCard";

export type ReviewCarouselHandle = {
  nudgeLeft: () => void;
  nudgeRight: () => void;
};

type ReviewCarouselTrackProps = {
  reviews: HomeReviewItem[];
  ref?: Ref<ReviewCarouselHandle>;
  index: number;
  onIndex: (index: number) => void;
};

export function ReviewCarouselTrack({ reviews, ref, index, onIndex }: ReviewCarouselTrackProps) {
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const count = reviews.length;
  const durationSeconds = Math.max(24, count * 7);

  useImperativeHandle(ref, () => ({
    nudgeLeft: () => count > 1 && onIndex((index + count - 1) % count),
    nudgeRight: () => count > 1 && onIndex((index + 1) % count),
  }), [count, index, onIndex]);

  useEffect(() => {
    onIndex(0);
  }, [count, onIndex]);

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setTimeout(() => onIndex((index + 1) % count), durationSeconds * 1000 / count);
    return () => window.clearTimeout(timer);
  }, [count, durationSeconds, index, isPaused, onIndex]);

  const review = reviews[index] ?? reviews[0];
  if (!review) return null;

  return (
    <div
      className="relative mx-auto w-full max-w-3xl min-w-0 rounded-[1.4rem] border-2 border-[#41050a] bg-[#580913] bg-[url('/reviews/burgundy-leather.webp')] bg-cover p-[5%] shadow-[0_18px_26px_-10px_#53270280,inset_0_2px_4px_#ffffff45] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      data-paused={isPaused}
    >
      <div aria-hidden className="absolute inset-2 rounded-2xl border border-dashed border-[#e09372]/65" />
      <div aria-hidden className="absolute inset-x-[10%] top-[3%] bottom-[10%] -rotate-4 border border-white bg-[#ebddc8] shadow-md" />
      <div aria-hidden className="absolute inset-x-[7%] top-[4%] bottom-[10%] rotate-1 border border-white bg-[#f7ede0] shadow-md" />
      <motion.div key={review.review_id}
        initial={reducedMotion ? false : { opacity: 0.6, y: 9 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative">
        <ReviewCard review={review} />
      </motion.div>
      {["left-0", "right-0 -scale-x-100"].map((side) => (
        <div key={side} aria-hidden className={side + " pointer-events-none absolute bottom-0 aspect-square w-[19%] overflow-hidden rounded-bl-[1.25rem] bg-[#540a11] bg-[url('/reviews/burgundy-leather.webp')] bg-cover [clip-path:polygon(0_0,100%_100%,0_100%)]"}>
          <div className="absolute top-3 left-0 w-[145%] origin-left rotate-45 border-t border-dashed border-[#e19170]/70" />
          <div className="absolute inset-2 rounded-bl-2xl border-b border-l border-dashed border-[#e19170]/70" />
        </div>
      ))}
    </div>
  );
}
