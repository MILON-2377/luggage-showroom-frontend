"use client";

import { useQuery } from "@tanstack/react-query";

import { manufacturingCategoryApi } from "../api/category.api";
import type { ListPublicCategoriesParams } from "../types/category.types";
import { queryKeys } from "@/src/lib/api/client/query-keys";

export function useManufacturingCategories(
  params: ListPublicCategoriesParams = {},
) {
  const page = params.page ?? 1;
  const pageSize = params.page_size ?? 20;

  return useQuery({
    queryKey: queryKeys.public.categoryList({ page, page_size: pageSize }),
    queryFn: () =>
      manufacturingCategoryApi.listPublic({
        page,
        page_size: pageSize,
      }),
    staleTime: 5 * 60 * 1000,
    placeholderData: (prev) => prev,
  });
}