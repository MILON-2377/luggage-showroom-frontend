import { publicFetch } from "@/src/lib/api/client";
import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    FetchHomeFeaturedProductsParams,
    HomeFeaturedProductsResponse,
} from "../types/feature-products.types";
import type {
    FetchHomeClientReviewsParams,
    HomeReviewListResponse,
    HomeReviewSummaryResponse,
} from "../types/client-reviews.types";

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
        `${PUBLIC_ENDPOINTS.home.featuredProducts}${buildFeaturedQueryString(params)}`,
    );
}

function buildReviewsQueryString(params: FetchHomeClientReviewsParams): string {
    const searchParams = new URLSearchParams();

    if (params.page !== undefined) searchParams.set("page", String(params.page));
    if (params.pageSize !== undefined) {
        searchParams.set("page_size", String(params.pageSize));
    }
    if (params.featuredOnly) searchParams.set("featured_only", "true");
    if (params.minRating !== undefined) {
        searchParams.set("min_rating", String(params.minRating));
    }

    const qs = searchParams.toString();
    return qs ? `?${qs}` : "";
}

export function getHomeClientReviews(
    params: FetchHomeClientReviewsParams = {},
    signal?: AbortSignal,
): Promise<HomeReviewListResponse> {
    return publicFetch<HomeReviewListResponse>(
        `${PUBLIC_ENDPOINTS.reviews.list}${buildReviewsQueryString(params)}`,
        { signal },
    );
}

export function getHomeReviewSummary(
    signal?: AbortSignal,
): Promise<HomeReviewSummaryResponse> {
    return publicFetch<HomeReviewSummaryResponse>(
        PUBLIC_ENDPOINTS.reviews.summary,
        { signal },
    );
}