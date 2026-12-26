"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type {
  CatalogSortValue,
  ProductQuery,
  QueryPatch,
} from "../types/product-query.types";
import type { ListPublicProductsParams } from "../types/product.types";

const ALLOWED_SORTS: CatalogSortValue[] = [
  "featured",
  "newest",
  "name",
  "price_asc",
  "price_desc",
];

const INITIAL_QUERY: ProductQuery = {
  search: "",
  categoryId: "",
  includeSubcategories: true,
  featuredOnly: false,
  minPrice: "",
  maxPrice: "",
  currency: "",
  sort: "featured",
  page: 1,
  pageSize: 12,
  cursors: { 1: undefined },
};

const URL_KEYS = [
  "q",
  "category_id",
  "subcategories",
  "featured",
  "min_price",
  "max_price",
  "currency",
  "sort",
  "page",
];

function parseQueryFromSearch(searchString: string): ProductQuery {
  const params = new URLSearchParams(searchString);
  const rawSort = params.get("sort");
  const sort: CatalogSortValue = ALLOWED_SORTS.includes(
    rawSort as CatalogSortValue,
  )
    ? (rawSort as CatalogSortValue)
    : "featured";

  const rawCurrency = (params.get("currency") || "").trim().toUpperCase();
  const currency = /^[A-Z]{3}$/.test(rawCurrency) ? rawCurrency : "";

  const page = Math.min(
    100000,
    Math.max(1, Math.floor(Number(params.get("page")) || 1)),
  );

  return {
    ...INITIAL_QUERY,
    search: (params.get("q") || "").slice(0, 100),
    categoryId: (params.get("category_id") || "").trim(),
    includeSubcategories: params.get("subcategories") !== "false",
    featuredOnly: params.get("featured") === "true",
    minPrice: (params.get("min_price") || "").trim().slice(0, 15),
    maxPrice: (params.get("max_price") || "").trim().slice(0, 15),
    currency,
    sort,
    page,
    cursors: { 1: undefined },
  };
}

function syncUrlQuery(next: ProductQuery) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  URL_KEYS.forEach((key) => url.searchParams.delete(key));

  const trimmedSearch = next.search.trim();
  if (trimmedSearch.length >= 2) {
    url.searchParams.set("q", trimmedSearch);
  }
  if (next.categoryId) {
    url.searchParams.set("category_id", next.categoryId);
  }
  if (!next.includeSubcategories) {
    url.searchParams.set("subcategories", "false");
  }
  if (next.featuredOnly) {
    url.searchParams.set("featured", "true");
  }
  if (next.minPrice) {
    url.searchParams.set("min_price", next.minPrice);
  }
  if (next.maxPrice) {
    url.searchParams.set("max_price", next.maxPrice);
  }
  if (next.currency) {
    url.searchParams.set("currency", next.currency);
  }
  if (next.sort !== "featured") {
    url.searchParams.set("sort", next.sort);
  }
  if (next.page > 1) {
    url.searchParams.set("page", String(next.page));
  }

  window.history.replaceState(null, "", url.pathname + url.search + url.hash);
}

export default function useProductQuery() {
  const [query, setQuery] = useState<ProductQuery>(INITIAL_QUERY);
  const [ready, setReady] = useState(false);
  const currentRef = useRef<ProductQuery>(INITIAL_QUERY);

  useEffect(() => {
    function read() {
      const parsed = parseQueryFromSearch(window.location.search);
      currentRef.current = parsed;
      setQuery(parsed);
      setReady(true);
    }

    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const update = useCallback((patch: QueryPatch) => {
    const prev = currentRef.current;
    const { nextPageCursor, ...restPatch } = patch;

    const hasFilterOrSortChange =
      "search" in restPatch ||
      "categoryId" in restPatch ||
      "includeSubcategories" in restPatch ||
      "featuredOnly" in restPatch ||
      "minPrice" in restPatch ||
      "maxPrice" in restPatch ||
      "currency" in restPatch ||
      "sort" in restPatch ||
      "pageSize" in restPatch;

    const nextPage =
      restPatch.page ?? (hasFilterOrSortChange ? 1 : prev.page);

    let nextCursors = restPatch.cursors ?? prev.cursors;
    if (hasFilterOrSortChange && !restPatch.cursors) {
      nextCursors = { 1: undefined };
    }
    if (nextPageCursor) {
      nextCursors = {
        ...nextCursors,
        [nextPageCursor.page]: nextPageCursor.cursor ?? undefined,
      };
    }

    const next: ProductQuery = {
      ...prev,
      ...restPatch,
      page: nextPage,
      cursors: nextCursors,
    };

    currentRef.current = next;
    setQuery(next);
    syncUrlQuery(next);
  }, []);

  const registerNextCursor = useCallback(
    (currentPage: number, nextCursor: string | null) => {
      if (!nextCursor) return;
      const prev = currentRef.current;
      const targetPage = currentPage + 1;
      if (prev.cursors[targetPage] === nextCursor) return;

      const next: ProductQuery = {
        ...prev,
        cursors: {
          ...prev.cursors,
          [targetPage]: nextCursor,
        },
      };
      currentRef.current = next;
      setQuery(next);
    },
    [],
  );

  const clear = useCallback(() => {
    const reset: ProductQuery = {
      ...INITIAL_QUERY,
      pageSize: currentRef.current.pageSize,
    };
    currentRef.current = reset;
    setQuery(reset);
    syncUrlQuery(reset);
  }, []);

  const trimmedSearch = query.search.trim();
  const isSearchTooShort = trimmedSearch.length === 1;
  const activeSearch = trimmedSearch.length >= 2 ? trimmedSearch : null;

  const apiParams: ListPublicProductsParams = {
    limit: query.pageSize,
    cursor: query.cursors[query.page] ?? null,
    q: activeSearch,
    category_id: query.categoryId || null,
    include_subcategories: query.includeSubcategories,
    is_featured: query.featuredOnly ? true : null,
    min_price: query.minPrice || null,
    max_price: query.maxPrice || null,
    currency: query.currency || null,
    sort: query.sort,
  };

  return {
    query,
    apiParams,
    isSearchTooShort,
    update,
    registerNextCursor,
    clear,
    ready,
  };
}
