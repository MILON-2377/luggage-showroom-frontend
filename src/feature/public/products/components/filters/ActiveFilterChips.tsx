"use client";

import { X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

import type { FilterProps } from "../../types/product-query.types";
import type { PublicProductListCategory } from "../../types/product.types";

interface ActiveFilterChipsProps extends FilterProps {
  categories?: PublicProductListCategory[];
}

export default function ActiveFilterChips({
  query,
  categories = [],
  onChange,
}: ActiveFilterChipsProps) {
  const { t, locale } = useLanguage();
  const c = t.productPage;
  const isZh = locale === "zh";

  const chips: { key: string; label: string; remove: () => void }[] = [];

  if (query.search.trim()) {
    chips.push({
      key: "search",
      label: query.search.trim(),
      remove: () => onChange({ search: "" }),
    });
  }

  if (query.featuredOnly) {
    chips.push({
      key: "featured",
      label: isZh ? "精选款式" : "Featured",
      remove: () => onChange({ featuredOnly: false }),
    });
  }

  if (query.categoryId) {
    const matched = categories.find(
      (cat) => cat.category_id === query.categoryId,
    );
    chips.push({
      key: "category",
      label: matched?.name || (isZh ? "已选分类" : "Category"),
      remove: () => onChange({ categoryId: "" }),
    });
  }

  if (query.minPrice) {
    chips.push({
      key: "minPrice",
      label: `${isZh ? "最低" : "Min"}: ${query.minPrice}`,
      remove: () => onChange({ minPrice: "" }),
    });
  }

  if (query.maxPrice) {
    chips.push({
      key: "maxPrice",
      label: `${isZh ? "最高" : "Max"}: ${query.maxPrice}`,
      remove: () => onChange({ maxPrice: "" }),
    });
  }

  if (query.currency) {
    chips.push({
      key: "currency",
      label: query.currency,
      remove: () => onChange({ currency: "" }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <Button
          key={chip.key}
          size="sm"
          variant="outline"
          onClick={chip.remove}
          aria-label={`${c.removeFilter}: ${chip.label}`}
          className="max-w-full gap-2 rounded-full text-xs"
        >
          <span className="truncate">{chip.label}</span>
          <X className="size-3" aria-hidden="true" />
        </Button>
      ))}
    </div>
  );
}