"use client";

import { useEffect, useState } from "react";

import {
  getPublicReviewSummary,
  listPublicReviews,
} from "../api/review.api";
import type {
  PaginationMetadata,
  PublicReviewItem,
  ReviewSummaryResponse,
} from "../types/review.types";

const PAGE_SIZE = 9;

export function usePublicReviewsPage() {
  const [page, setPage] = useState(1);
  const [minRating, setMinRating] = useState<number | undefined>(undefined);
  const [items, setItems] = useState<PublicReviewItem[]>([]);
  const [pagination, setPagination] = useState<PaginationMetadata | null>(null);
  const [summary, setSummary] = useState<ReviewSummaryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const [listRes, summaryRes] = await Promise.all([
          listPublicReviews(
            { page, pageSize: PAGE_SIZE, minRating },
            controller.signal,
          ),
          getPublicReviewSummary(controller.signal).catch(() => null),
        ]);

        if (controller.signal.aborted) return;

        setItems(listRes.items);
        setPagination(listRes.pagination);
        if (summaryRes) {
          setSummary(summaryRes);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error && err.message.trim()
            ? err.message
            : "Unable to load reviews right now.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [page, minRating]);

  function handleMinRatingChange(next: number | undefined) {
    setPage(1);
    setMinRating(next);
  }

  return {
    items,
    pagination,
    summary,
    page,
    minRating,
    isLoading,
    error,
    setPage,
    handleMinRatingChange,
  };
}