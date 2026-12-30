"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { getPublicProduct, listPublicProducts } from "../api/product.api";
import type {
  ListPublicProductsParams,
  PublicProductDetail,
  PublicProductListResponse,
} from "../types/product.types";

export function usePublicProductsListQuery(
  params: ListPublicProductsParams = {},
  enabled = true,
) {
  return useQuery<PublicProductListResponse, Error>({
    queryKey: queryKeys.public.productList(params),
    queryFn: () => listPublicProducts(params),
    enabled,
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}


export function usePublicProductDetailQuery(productId: string) {
  return useQuery<PublicProductDetail, Error>({
    queryKey: queryKeys.public.product(productId),
    queryFn: () => getPublicProduct(productId),
    enabled: Boolean(productId.trim()),
    staleTime: 60 * 1000,
  });
}