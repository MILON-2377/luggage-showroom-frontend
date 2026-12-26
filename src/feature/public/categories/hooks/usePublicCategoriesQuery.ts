// src/feature/public/categories/hooks/usePublicCategoriesQuery.ts
"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import {
  listPublicCategories,
  type ListPublicCategoriesParams,
} from "../api/public-categories.api";

export function usePublicCategoriesQuery(
  params: ListPublicCategoriesParams = {},
) {
  const page = params.page ?? 1;
  const pageSize = params.page_size ?? 20;

  return useQuery({
    queryKey: queryKeys.public.categoryList({
      page,
      page_size: pageSize,
    }),
    queryFn: () =>
      listPublicCategories({
        page,
        page_size: pageSize,
      }),
    staleTime: 60_000,
  });
}