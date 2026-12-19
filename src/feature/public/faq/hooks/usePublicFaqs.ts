"use client";

import { useEffect, useMemo, useState } from "react";

import { getPublicFaqs } from "../api/faq.api";
import type {
  Language,
  PublicFaqCategory,
  PublicFaqItem,
} from "../types/faq.types";

export const ALL_FAQ_CATEGORY = "All";

export function usePublicFaqs(language?: Language) {
  const [categories, setCategories] = useState<PublicFaqCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>(ALL_FAQ_CATEGORY);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await getPublicFaqs(language, controller.signal);
        if (controller.signal.aborted) return;
        setCategories(res.categories);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error && err.message.trim()
            ? err.message
            : "Unable to load FAQs right now.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, [language]);

  const categoryNames = useMemo(
    () => [ALL_FAQ_CATEGORY, ...categories.map((c) => c.category)],
    [categories],
  );

  const filteredItems = useMemo<Array<PublicFaqItem & { category: string }>>(() => {
    const q = searchQuery.trim().toLowerCase();

    return categories
      .filter(
        (group) =>
          activeCategory === ALL_FAQ_CATEGORY || group.category === activeCategory,
      )
      .flatMap((group) =>
        group.items
          .filter((item) => {
            if (!q) return true;
            return (
              item.question.toLowerCase().includes(q) ||
              item.answer.toLowerCase().includes(q) ||
              group.category.toLowerCase().includes(q)
            );
          })
          .map((item) => ({ ...item, category: group.category })),
      );
  }, [categories, activeCategory, searchQuery]);

  return {
    categories,
    categoryNames,
    filteredItems,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    isLoading,
    error,
  };
}