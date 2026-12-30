import { publicFetch } from "@/src/lib/api/client";
import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    PublicReviewListResponse,
    ReviewSummaryResponse,
    SubmitReviewRequest,
    SubmitReviewResponse,
} from "../types/review.types";

export interface ListPublicReviewsParams {
    page?: number;
    pageSize?: number;
    featuredOnly?: boolean;
    minRating?: number;
}

export function listPublicReviews(
    params: ListPublicReviewsParams = {},
    signal?: AbortSignal,
): Promise<PublicReviewListResponse> {
    const search = new URLSearchParams();
    if (params.page !== undefined) search.set("page", String(params.page));
    if (params.pageSize !== undefined) {
        search.set("page_size", String(params.pageSize));
    }
    if (params.featuredOnly) search.set("featured_only", "true");
    if (params.minRating !== undefined) {
        search.set("min_rating", String(params.minRating));
    }

    const query = search.toString();
    return publicFetch<PublicReviewListResponse>(
        query
            ? `${PUBLIC_ENDPOINTS.reviews.list}?${query}`
            : PUBLIC_ENDPOINTS.reviews.list,
        { signal },
    );
}

export function getPublicReviewSummary(
    signal?: AbortSignal,
): Promise<ReviewSummaryResponse> {
    return publicFetch<ReviewSummaryResponse>(
        PUBLIC_ENDPOINTS.reviews.summary,
        { signal },
    );
}

export function submitPublicReview(
    payload: SubmitReviewRequest,
): Promise<SubmitReviewResponse> {
    return publicFetch<SubmitReviewResponse>(PUBLIC_ENDPOINTS.reviews.list, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
}