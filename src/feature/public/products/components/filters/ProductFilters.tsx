"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { useLanguage } from "@/src/providers";

import type { FilterProps } from "../../types/product-query.types";
import type { PublicProductListCategory } from "../../types/product.types";

const CURRENCY_OPTIONS = ["", "USD", "CNY", "EUR", "GBP"] as const;

interface ProductFiltersProps extends FilterProps {
  categories?: PublicProductListCategory[];
  onClear: () => void;
}

export default function ProductFilters({
  query,
  categories = [],
  onChange,
  onClear,
}: ProductFiltersProps) {
  const { t, locale } = useLanguage();
  const isZh = locale === "zh";

  const hasActiveFilters = Boolean(
    query.search ||
      query.categoryId ||
      query.featuredOnly ||
      query.minPrice ||
      query.maxPrice ||
      query.currency,
  );

  return (
    <div className="space-y-6 rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between border-b border-border pb-3.5">
        <span className="text-xs font-medium text-primary">
          {t.productPage.filters}
        </span>

        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="h-auto gap-1 px-2 py-1 text-[11px] text-accent hover:text-primary"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            {isZh ? "重置" : "Reset"}
          </Button>
        )}
      </div>

      {/* Featured toggle */}
      <div className="space-y-2.5">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">
          {isZh ? "精选状态" : "Collection"}
        </span>
        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-background/60 px-3.5 py-2.5 text-xs text-primary transition-colors hover:border-accent/40">
          <input
            type="checkbox"
            checked={query.featuredOnly}
            onChange={(e) =>
              onChange({ featuredOnly: e.target.checked, page: 1 })
            }
            className="size-3.5 accent-[#a58b65]"
          />
          <span>{isZh ? "仅看精选款式" : "Featured Styles Only"}</span>
        </label>
      </div>

      {/* Category selection (populated from loaded catalog items + active URL filter) */}
      {categories.length > 0 && (
        <div className="space-y-2.5 border-t border-border pt-5">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">
            {t.productPage.categoriesTitle}
          </span>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => onChange({ categoryId: "", page: 1 })}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                !query.categoryId
                  ? "bg-accent/15 font-medium text-accent"
                  : "text-secondary hover:bg-background hover:text-primary"
              }`}
            >
              <span>{isZh ? "全部分类" : "All Categories"}</span>
            </button>
            {categories.map((cat) => {
              const selected = query.categoryId === cat.category_id;
              return (
                <button
                  key={cat.category_id}
                  type="button"
                  onClick={() =>
                    onChange({
                      categoryId: selected ? "" : cat.category_id,
                      page: 1,
                    })
                  }
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                    selected
                      ? "bg-accent/15 font-medium text-accent"
                      : "text-secondary hover:bg-background hover:text-primary"
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price Range & Currency */}
      <div className="space-y-3 border-t border-border pt-5">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">
          {isZh ? "参考起订价范围" : "Starting Price Range"}
        </span>

        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            min={0}
            step="0.01"
            inputMode="decimal"
            value={query.minPrice}
            onChange={(e) => onChange({ minPrice: e.target.value, page: 1 })}
            placeholder={isZh ? "最低价" : "Min"}
            aria-label={isZh ? "最低价格" : "Minimum price"}
            className="h-10 rounded-xl border-border bg-background text-xs"
          />
          <Input
            type="number"
            min={0}
            step="0.01"
            inputMode="decimal"
            value={query.maxPrice}
            onChange={(e) => onChange({ maxPrice: e.target.value, page: 1 })}
            placeholder={isZh ? "最高价" : "Max"}
            aria-label={isZh ? "最高价格" : "Maximum price"}
            className="h-10 rounded-xl border-border bg-background text-xs"
          />
        </div>

        <select
          value={query.currency}
          onChange={(e) => onChange({ currency: e.target.value, page: 1 })}
          aria-label={isZh ? "货币筛选" : "Filter by currency"}
          className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs text-primary outline-none focus:border-accent"
        >
          {CURRENCY_OPTIONS.map((code) => (
            <option key={code || "ALL"} value={code}>
              {code
                ? `${isZh ? "币种" : "Currency"}: ${code}`
                : isZh
                  ? "所有币种"
                  : "All Currencies"}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}