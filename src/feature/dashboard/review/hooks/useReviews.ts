"use client";

import {
    keepPreviousData,
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { reviewApi } from "../api/review.api";
import type {
    AdminReviewResponse,
    CreateReviewRequest,
    ListAdminReviewsParams,
    RejectReviewRequest,
    ReorderReviewsRequest,
    SetReviewFeaturedRequest,
    UpdateReviewRequest,
} from "../types/review.types";

export const reviewQueryKeys = {
    all: ["admin", "reviews"] as const,
    lists: () => [...reviewQueryKeys.all, "list"] as const,
    list: (params: ListAdminReviewsParams) =>
        [...reviewQueryKeys.lists(), params] as const,
    stats: () => [...reviewQueryKeys.all, "stats"] as const,
    details: () => [...reviewQueryKeys.all, "detail"] as const,
    detail: (reviewId: string) =>
        [...reviewQueryKeys.details(), reviewId] as const,
};

export function useReviewsPageQuery(params: ListAdminReviewsParams) {
    return useQuery({
        queryKey: reviewQueryKeys.list(params),
        queryFn: () => reviewApi.list(params),
        placeholderData: keepPreviousData,
    });
}

export function useReviewStatsQuery() {
    return useQuery({
        queryKey: reviewQueryKeys.stats(),
        queryFn: () => reviewApi.getStats(),
    });
}

export function useReviewDetailQuery(reviewId: string) {
    return useQuery({
        queryKey: reviewQueryKeys.detail(reviewId),
        queryFn: () => reviewApi.getById(reviewId),
        enabled: Boolean(reviewId),
    });
}

export function useCreateReviewMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateReviewRequest) => reviewApi.create(payload),
        onSuccess: (created: AdminReviewResponse) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            queryClient.setQueryData(
                reviewQueryKeys.detail(created.review_id),
                created,
            );
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.stats(),
            });
        },
    });
}

export function useUpdateReviewMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            reviewId,
            payload,
        }: {
            reviewId: string;
            payload: UpdateReviewRequest;
        }) => reviewApi.update(reviewId, payload),
        onSuccess: (updated: AdminReviewResponse) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            queryClient.setQueryData(
                reviewQueryKeys.detail(updated.review_id),
                updated,
            );
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.stats(),
            });
        },
    });
}

export function useApproveReviewMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (reviewId: string) => reviewApi.approve(reviewId),
        onSuccess: (_data, reviewId) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.detail(reviewId),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.stats(),
            });
        },
    });
}

export function useRejectReviewMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            reviewId,
            payload,
        }: {
            reviewId: string;
            payload?: RejectReviewRequest;
        }) => reviewApi.reject(reviewId, payload),
        onSuccess: (_data, { reviewId }) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.detail(reviewId),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.stats(),
            });
        },
    });
}

export function useSetReviewFeaturedMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            reviewId,
            payload,
        }: {
            reviewId: string;
            payload: SetReviewFeaturedRequest;
        }) => reviewApi.setFeatured(reviewId, payload),
        onSuccess: (_data, { reviewId }) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.detail(reviewId),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.stats(),
            });
        },
    });
}

export function useReorderReviewsMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ReorderReviewsRequest) =>
            reviewApi.reorder(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.lists(),
            });
        },
    });
}

export function useDeleteReviewMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (reviewId: string) => reviewApi.delete(reviewId),
        onSuccess: (_data, reviewId) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            queryClient.removeQueries({
                queryKey: reviewQueryKeys.detail(reviewId),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.stats(),
            });
        },
    });
}

export function useRestoreReviewMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (reviewId: string) => reviewApi.restore(reviewId),
        onSuccess: (_data, reviewId) => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.detail(reviewId),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.lists(),
            });
            void queryClient.invalidateQueries({
                queryKey: reviewQueryKeys.stats(),
            });
        },
    });
}