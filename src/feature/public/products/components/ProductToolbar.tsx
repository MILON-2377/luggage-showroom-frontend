"use client";

import { Loader2, Search, SlidersHorizontal, X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { useLanguage } from "@/src/providers";

import type { CatalogSortValue } from "../types/product-query.types";
import ProductSort from "./ProductSort";

interface ProductToolbarProps {
  totalLoaded: number;
  hasNext: boolean;
  isFetching: boolean;
  search: string;
  isSearchTooShort: boolean;
  sort: CatalogSortValue;
  onSearchChange: (search: string) => void;
  onSort: (sort: CatalogSortValue) => void;
  onFilters: () => void;
}

export default function ProductToolbar({
  totalLoaded,
  hasNext,
  isFetching,
  search,
  isSearchTooShort,
  sort,
  onSearchChange,
  onSort,
  onFilters,
}: ProductToolbarProps) {
  const { t, locale } = useLanguage();
  const isZh = locale === "zh";

  return (
    <div className="space-y-2 border-b border-border pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <p role="status" className="text-xs text-secondary">
            {t.productPage.results}:{" "}
            <span className="text-primary tabular-nums">
              {totalLoaded}
              {hasNext ? "+" : ""}
            </span>
          </p>
          {isFetching && (
            <Loader2
              className="size-3.5 animate-spin text-accent"
              aria-label={isZh ? "正在更新目录" : "Updating catalog"}
            />
          )}
        </div>

        <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:flex-initial">
          <div className="relative min-w-[200px] flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-secondary"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                t.productPage.searchPlaceholder ||
                (isZh ? "搜索产品名称或编号..." : "Search name or code...")
              }
              aria-label={
                t.productPage.searchPlaceholder || "Search products"
              }
              className="h-11 rounded-xl border-border bg-surface pl-9 pr-8 text-xs text-primary placeholder:text-secondary/70 focus-visible:border-accent"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label={isZh ? "清除搜索" : "Clear search"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-secondary hover:text-primary"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={onFilters}
            aria-label={t.productPage.filters}
            className="h-11 w-11 rounded-xl lg:hidden"
          >
            <SlidersHorizontal className="size-4" />
          </Button>

          <ProductSort value={sort} onChange={onSort} />
        </div>
      </div>

      {isSearchTooShort && (
        <p className="text-[11px] text-secondary">
          {isZh
            ? "请至少输入 2 个字符以开始搜索。"
            : "Enter at least 2 characters to search the catalog."}
        </p>
      )}
    </div>
  );
}