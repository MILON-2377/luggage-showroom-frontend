import { publicFetch } from "@/src/lib/api/client";

import type {
  FetchHomeFeaturedProductsParams,
  HomeFeaturedProductsResponse,
} from "../types/feature-products.types";

function buildFeaturedQueryString(
  params: FetchHomeFeaturedProductsParams,
): string {
  const searchParams = new URLSearchParams();

  searchParams.set("is_featured", "true");

  if (params.limit !== undefined) {
    searchParams.set("limit", String(params.limit));
  }

  if (params.currency && params.currency.trim()) {
    searchParams.set("currency", params.currency.trim().toUpperCase());
  }

  if (params.sort) {
    searchParams.set("sort", params.sort);
  }

  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

export function getHomeFeaturedProducts(
  params: FetchHomeFeaturedProductsParams = {},
): Promise<HomeFeaturedProductsResponse> {
  return publicFetch<HomeFeaturedProductsResponse>(
    `home/featured-products${buildFeaturedQueryString(params)}`,
  );
}