"use client";

import type { RefObject } from "react";

import FaqAccordion from "./FaqAccordion";
import FaqCategoryTabs from "./FaqCategoryTabs";

type FaqCategoryTab = {
  id: string;
  label: string;
};

type FaqAccordionItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

type FaqAnswersColumnProps = {
  containerRef: RefObject<HTMLDivElement | null>;
  title: string;
  resultsLabel: string;
  categories: FaqCategoryTab[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  items: FaqAccordionItem[];
  openId: string | null;
  onToggleItem: (id: string) => void;
  isLoading: boolean;
  error: string | null;
};

export default function FaqAnswersColumn({
  containerRef,
  title,
  resultsLabel,
  categories,
  selectedCategory,
  onSelectCategory,
  items,
  openId,
  onToggleItem,
  isLoading,
  error,
}: FaqAnswersColumnProps) {
  return (
    <div ref={containerRef} className="min-w-0 scroll-mt-28">
      <h2 className="mb-6 font-serif text-3xl text-primary">{title}</h2>

      <FaqCategoryTabs
        categories={categories}
        selected={selectedCategory}
        onSelect={onSelectCategory}
      />

      <p role="status" className="my-5 text-xs text-secondary">
        {resultsLabel}: {items.length}
      </p>

      {error && (
        <div className="mb-5 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-600">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-16 animate-pulse rounded-xl border border-border bg-surface/60"
            />
          ))}
        </div>
      ) : (
        <FaqAccordion items={items} openId={openId} onToggle={onToggleItem} />
      )}
    </div>
  );
}