"use client";

import { useCallback, useEffect, useState } from "react";

import { getHomeFeaturedProducts } from "../api/home.api";
import type {
  FetchHomeFeaturedProductsParams,
  HomeFeaturedProductItem,
} from "../types/feature-products.types";

export interface UseHomeFeaturedProductsResult {
  items: HomeFeaturedProductItem[];
  isLoading: boolean;
  hasError: boolean;
  refetch: () => void;
}

export function useHomeFeaturedProducts(
  params: FetchHomeFeaturedProductsParams = {},
): UseHomeFeaturedProductsResult {
  const limit = params.limit ?? 8;
  const currency = params.currency ?? null;
  const sort = params.sort ?? "featured";

  const [reloadKey, setReloadKey] = useState(0);
  const [state, setState] = useState<{
    resolvedKey: string;
    items: HomeFeaturedProductItem[];
    hasError: boolean;
  }>({
    resolvedKey: "",
    items: [],
    hasError: false,
  });

  const requestKey = `${limit}:${currency ?? ""}:${sort}:${reloadKey}`;

  useEffect(() => {
    let cancelled = false;

    getHomeFeaturedProducts({
      limit,
      currency,
      sort,
    })
      .then((res) => {
        if (cancelled) return;
        setState({
          resolvedKey: requestKey,
          items: res.items ?? [],
          hasError: false,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setState({
          resolvedKey: requestKey,
          items: [],
          hasError: true,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [limit, currency, sort, requestKey]);

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  const isLoading = state.resolvedKey !== requestKey;

  return {
    items: isLoading ? [] : state.items,
    isLoading,
    hasError: isLoading ? false : state.hasError,
    refetch,
  };
}