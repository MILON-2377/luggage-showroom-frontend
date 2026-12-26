import { publicFetch } from "@/src/lib/api/client";
import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type { PublicProductCategoryListResponse } from "../types/public-categories.types";

export interface ListPublicCategoriesParams {
  page?: number;
  page_size?: number;
}

function buildQueryString(params: ListPublicCategoriesParams): string {
  const searchParams = new URLSearchParams();

  searchParams.set("page", String(Math.max(1, Math.trunc(params.page ?? 1))));
  searchParams.set("page_size", String(Math.min(100, Math.max(1, Math.trunc(params.page_size ?? 20)))));

  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

export function listPublicCategories(
  params: ListPublicCategoriesParams = {},
): Promise<PublicProductCategoryListResponse> {
  return publicFetch<PublicProductCategoryListResponse>(
    `${PUBLIC_ENDPOINTS.categories.list}${buildQueryString(params)}`,
    { cache: "force-cache" },
  );
}
