"use client";

import { useEffect, useState } from "react";

import {
  getHomeClientReviews,
  getHomeReviewSummary,
} from "../api/home.api";
import { FALLBACK_HOME_REVIEWS } from "../utils/review.utils";
import type {
  HomeReviewItem,
  HomeReviewSummaryResponse,
} from "../types/client-reviews.types";

export function useHomeClientReviews() {
  const [reviews, setReviews] = useState<HomeReviewItem[]>(FALLBACK_HOME_REVIEWS);
  const [summary, setSummary] = useState<HomeReviewSummaryResponse | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const [featuredRes, summaryRes] = await Promise.all([
          getHomeClientReviews(
            { page: 1, pageSize: 12, featuredOnly: true },
            controller.signal,
          ),
          getHomeReviewSummary(controller.signal).catch(() => null),
        ]);

        if (controller.signal.aborted) return;

        let items = featuredRes.items;
        if (items.length === 0) {
          const fallbackRes = await getHomeClientReviews(
            { page: 1, pageSize: 12 },
            controller.signal,
          );
          if (controller.signal.aborted) return;
          items = fallbackRes.items;
        }

        if (items.length > 0) {
          setReviews(items);
        }
        if (summaryRes) {
          setSummary(summaryRes);
        }
      } catch {
        // Keep fallback cards on transient network errors.
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  return { reviews, summary };
}