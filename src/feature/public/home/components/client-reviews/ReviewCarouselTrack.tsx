"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { motion, useAnimationControls } from "motion/react";

import type { HomeReviewItem } from "../../types/client-reviews.types";
import { ReviewCard } from "./ReviewCard";

export type ReviewCarouselHandle = {
  nudgeLeft: () => void;
  nudgeRight: () => void;
};

type ReviewCarouselTrackProps = {
  reviews: HomeReviewItem[];
  ref?: Ref<ReviewCarouselHandle>;
};

const STEP_PX = 414;

export function ReviewCarouselTrack({ reviews, ref }: ReviewCarouselTrackProps) {
  const controls = useAnimationControls();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  const loopedReviews = reviews.length > 1 ? [...reviews, ...reviews] : reviews;
  const loopDistance = Math.max(STEP_PX, reviews.length * STEP_PX);
  const durationSeconds = Math.max(24, reviews.length * 7);

  function wrapOffset(value: number, span: number): number {
    if (span <= 0) return 0;
    const mod = value % span;
    return mod > 0 ? mod - span : mod;
  }

  function getHalfWidth(): number {
    const el = trackRef.current;
    if (!el) return loopDistance;
    return reviews.length > 1 ? el.scrollWidth / 2 : el.scrollWidth;
  }

  function startMarquee(fromX = offsetRef.current) {
    if (reviews.length <= 1 || isPausedRef.current) return;

    const span = getHalfWidth();
    const startX = wrapOffset(fromX, span);
    offsetRef.current = startX;

    void controls.start({
      x: [startX, startX - span],
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
        duration: durationSeconds,
      },
    });
  }

  function nudge(delta: number) {
    const span = getHalfWidth();
    const nextX = wrapOffset(offsetRef.current + delta, span);
    offsetRef.current = nextX;

    controls.stop();
    void controls
      .start({
        x: nextX,
        transition: { type: "spring", stiffness: 260, damping: 28 },
      })
      .then(() => {
        if (!isPausedRef.current) {
          startMarquee(offsetRef.current);
        }
      });
  }

  useImperativeHandle(
    ref,
    () => ({
      nudgeLeft: () => nudge(-STEP_PX),
      nudgeRight: () => nudge(STEP_PX),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reviews.length, durationSeconds],
  );

  useEffect(() => {
    offsetRef.current = 0;
    void controls.set({ x: 0 });
    startMarquee(0);

    return () => {
      controls.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reviews.length, durationSeconds]);

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => {
        isPausedRef.current = true;
        setIsPaused(true);
        controls.stop();
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
        setIsPaused(false);
        startMarquee(offsetRef.current);
      }}
      data-paused={isPaused ? "true" : "false"}
    >
      <motion.div
        ref={trackRef}
        className="flex w-max gap-6"
        initial={{ x: 0 }}
        animate={controls}
      >
        {loopedReviews.map((review, index) => (
          <ReviewCard
            key={`${review.review_id}-${index}`}
            review={review}
          />
        ))}
      </motion.div>
    </div>
  );
}