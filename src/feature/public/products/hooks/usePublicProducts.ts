"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";

import { getPublicProduct, listPublicProducts } from "../api/product.api";
import type {
  ListPublicProductsParams,
  PublicProductDetail,
  PublicProductListResponse,
} from "../types/product.types";

export const publicProductKeys = {
  all: ["public", "product"] as const,
  lists: () => [...publicProductKeys.all, "list"] as const,
  list: (params: ListPublicProductsParams) =>
    [...publicProductKeys.lists(), params] as const,
  details: () => [...publicProductKeys.all, "detail"] as const,
  detail: (productId: string) =>
    [...publicProductKeys.details(), productId] as const,
};

export function usePublicProductsListQuery(
  params: ListPublicProductsParams = {},
  enabled = true,
) {
  return useQuery<PublicProductListResponse, Error>({
    queryKey: publicProductKeys.list(params),
    queryFn: () => listPublicProducts(params),
    enabled,
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}

export function usePublicProductsInfiniteQuery(
  params: Omit<ListPublicProductsParams, "cursor"> = {},
  enabled = true,
) {
  return useInfiniteQuery<
    PublicProductListResponse,
    Error,
    { pages: PublicProductListResponse[]; pageParams: (string | undefined)[] },
    ReturnType<typeof publicProductKeys.list>,
    string | undefined
  >({
    queryKey: publicProductKeys.list({ ...params, cursor: null }),
    initialPageParam: undefined,
    enabled,
    queryFn: ({ pageParam }) =>
      listPublicProducts({
        ...params,
        cursor: pageParam ?? null,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.has_next && lastPage.next_cursor
        ? lastPage.next_cursor
        : undefined,
    staleTime: 60 * 1000,
  });
}

export function usePublicProductDetailQuery(productId: string) {
  return useQuery<PublicProductDetail, Error>({
    queryKey: publicProductKeys.detail(productId),
    queryFn: () => getPublicProduct(productId),
    enabled: Boolean(productId.trim()),
    staleTime: 60 * 1000,
  });
}