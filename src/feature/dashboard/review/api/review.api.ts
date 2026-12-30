import { adminFetch } from "@/src/lib/api/client/admin-fetch";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    AdminReviewListResponse,
    AdminReviewResponse,
    CreateReviewRequest,
    ListAdminReviewsParams,
    RejectReviewRequest,
    ReorderReviewsRequest,
    ReorderReviewsResponse,
    RestoreReviewResponse,
    ReviewStatsResponse,
    ReviewStatusResponse,
    SetReviewFeaturedRequest,
    UpdateReviewRequest,
} from "../types/review.types";

function buildReviewsQueryString(params: ListAdminReviewsParams): string {
    const searchParams = new URLSearchParams();

    if (params.page !== undefined) {
        searchParams.set("page", String(params.page));
    }
    if (params.page_size !== undefined) {
        searchParams.set("page_size", String(params.page_size));
    }
    if (params.search && params.search.trim()) {
        searchParams.set("search", params.search.trim());
    }
    if (params.status) {
        searchParams.set("status", params.status);
    }
    if (params.source) {
        searchParams.set("source", params.source);
    }
    if (params.rating !== undefined && params.rating !== null) {
        searchParams.set("rating", String(params.rating));
    }
    if (params.is_featured !== undefined && params.is_featured !== null) {
        searchParams.set("is_featured", String(params.is_featured));
    }
    if (params.created_from) {
        searchParams.set("created_from", params.created_from);
    }
    if (params.created_to) {
        searchParams.set("created_to", params.created_to);
    }
    if (params.include_deleted !== undefined) {
        searchParams.set("include_deleted", String(params.include_deleted));
    }
    if (params.sort_by) {
        searchParams.set("sort_by", params.sort_by);
    }
    if (params.sort_order) {
        searchParams.set("sort_order", params.sort_order);
    }

    const query = searchParams.toString();
    return query ? `?${query}` : "";
}

export const reviewApi = {
    list(params: ListAdminReviewsParams = {}): Promise<AdminReviewListResponse> {
        const queryString = buildReviewsQueryString(params);
        return adminFetch<AdminReviewListResponse>(
            `${ADMIN_ENDPOINTS.reviews.list}${queryString}`,
            {
                cache: "no-store",
            },
        );
    },

    getStats(): Promise<ReviewStatsResponse> {
        return adminFetch<ReviewStatsResponse>(ADMIN_ENDPOINTS.reviews.stats, {
            cache: "no-store",
        });
    },

    create(payload: CreateReviewRequest): Promise<AdminReviewResponse> {
        return adminFetch<AdminReviewResponse>(ADMIN_ENDPOINTS.reviews.create, {
            method: "POST",
            body: JSON.stringify(payload),
            cache: "no-store",
        });
    },

    reorder(payload: ReorderReviewsRequest): Promise<ReorderReviewsResponse> {
        return adminFetch<ReorderReviewsResponse>(
            ADMIN_ENDPOINTS.reviews.reorder,
            {
                method: "PUT",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    getById(reviewId: string): Promise<AdminReviewResponse> {
        return adminFetch<AdminReviewResponse>(
            ADMIN_ENDPOINTS.reviews.detail(reviewId),
            { cache: "no-store" },
        );
    },

    update(
        reviewId: string,
        payload: UpdateReviewRequest,
    ): Promise<AdminReviewResponse> {
        return adminFetch<AdminReviewResponse>(
            ADMIN_ENDPOINTS.reviews.detail(reviewId),
            {
                method: "PATCH",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    approve(reviewId: string): Promise<ReviewStatusResponse> {
        return adminFetch<ReviewStatusResponse>(
            ADMIN_ENDPOINTS.reviews.approve(reviewId),
            {
                method: "POST",
                cache: "no-store",
            },
        );
    },

    reject(
        reviewId: string,
        payload?: RejectReviewRequest,
    ): Promise<ReviewStatusResponse> {
        return adminFetch<ReviewStatusResponse>(
            ADMIN_ENDPOINTS.reviews.reject(reviewId),
            {
                method: "POST",
                body: payload ? JSON.stringify(payload) : undefined,
                cache: "no-store",
            },
        );
    },

    setFeatured(
        reviewId: string,
        payload: SetReviewFeaturedRequest,
    ): Promise<ReviewStatusResponse> {
        return adminFetch<ReviewStatusResponse>(
            ADMIN_ENDPOINTS.reviews.featured(reviewId),
            {
                method: "PUT",
                body: JSON.stringify(payload),
                cache: "no-store",
            },
        );
    },

    delete(reviewId: string): Promise<void> {
        return adminFetch<void>(ADMIN_ENDPOINTS.reviews.detail(reviewId), {
            method: "DELETE",
            cache: "no-store",
        });
    },

    restore(reviewId: string): Promise<RestoreReviewResponse> {
        return adminFetch<RestoreReviewResponse>(
            ADMIN_ENDPOINTS.reviews.restore(reviewId),
            {
                method: "POST",
                cache: "no-store",
            },
        );
    },
};