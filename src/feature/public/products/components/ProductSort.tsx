"use client";

import { useLanguage } from "@/src/providers";
import type { CatalogSortValue } from "../types/product-query.types";

const SORT_LABELS: Record<
  CatalogSortValue,
  { en: string; zh: string }
> = {
  featured: { en: "Featured", zh: "精选推荐" },
  newest: { en: "Newest Arrivals", zh: "最新上架" },
  name: { en: "Name", zh: "名称" },
  price_asc: { en: "Price: Low to High", zh: "价格：从低到高" },
  price_desc: { en: "Price: High to Low", zh: "价格：从高到低" },
};

export default function ProductSort({
  value,
  onChange,
}: {
  value: CatalogSortValue;
  onChange: (sort: CatalogSortValue) => void;
}) {
  const { t, locale } = useLanguage();
  const isZh = locale === "zh";

  return (
    <label className="inline-flex items-center gap-2 text-xs text-secondary">
      <span className="sr-only">{t.productPage.sortLabel || "Sort by"}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as CatalogSortValue)}
        aria-label={t.productPage.sortLabel || "Sort products"}
        className="h-11 rounded-xl border border-border bg-surface px-3.5 text-xs text-primary outline-none transition-colors focus:border-accent"
      >
        {(Object.keys(SORT_LABELS) as CatalogSortValue[]).map((key) => (
          <option key={key} value={key}>
            {isZh ? SORT_LABELS[key].zh : SORT_LABELS[key].en}
          </option>
        ))}
      </select>
    </label>
  );
}
