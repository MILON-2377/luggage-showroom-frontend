import { publicFetch } from "@/src/lib/api/client";
import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type { PublicProductCategoryListResponse } from "../types/public-categories.types";

export interface ListPublicCategoriesParams {
  page?: number;
  page_size?: number;
}

function buildQueryString(params: ListPublicCategoriesParams): string {
  const searchParams = new URLSearchParams();

  if (params.page !== undefined) {
    searchParams.set("page", String(params.page));
  }
  if (params.page_size !== undefined) {
    searchParams.set("page_size", String(params.page_size));
  }

  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

export function listPublicCategories(
  params: ListPublicCategoriesParams = {},
): Promise<PublicProductCategoryListResponse> {
  return publicFetch<PublicProductCategoryListResponse>(
    `${PUBLIC_ENDPOINTS.categories.list}${buildQueryString(params)}`,
  );
}