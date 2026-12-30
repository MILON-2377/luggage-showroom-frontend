"use client";

import { useMemo, useState } from "react";

import type {
    ReviewSource,
    ReviewSortBy,
    ReviewSortOrder,
    ReviewStatus,
} from "../types/review.types";
import {
    useApproveReviewMutation,
    useDeleteReviewMutation,
    useRejectReviewMutation,
    useRestoreReviewMutation,
    useReviewsPageQuery,
    useReviewStatsQuery,
    useSetReviewFeaturedMutation,
} from "./useReviews";

export type FeaturedFilterValue = "" | "true" | "false";

function toStartOfDayIso(dateStr: string): string | null {
    if (!dateStr) return null;
    return `${dateStr}T00:00:00Z`;
}

function toEndOfDayIso(dateStr: string): string | null {
    if (!dateStr) return null;
    return `${dateStr}T23:59:59.999Z`;
}

export function useReviewsListController() {
    const [page, setPage] = useState<number>(1);
    const [pageSize] = useState<number>(20);

    const [searchInput, setSearchInput] = useState<string>("");
    const [appliedSearch, setAppliedSearch] = useState<string | null>(null);

    const [statusFilter, setStatusFilter] = useState<ReviewStatus | "">("");
    const [sourceFilter, setSourceFilter] = useState<ReviewSource | "">("");
    const [ratingFilter, setRatingFilter] = useState<string>("");
    const [featuredFilter, setFeaturedFilter] =
        useState<FeaturedFilterValue>("");
    const [includeDeleted, setIncludeDeleted] = useState<boolean>(false);
    const [createdFrom, setCreatedFrom] = useState<string>("");
    const [createdTo, setCreatedTo] = useState<string>("");
    const [sortBy, setSortBy] = useState<ReviewSortBy>("created_at");
    const [sortOrder, setSortOrder] = useState<ReviewSortOrder>("desc");

    const [actionError, setActionError] = useState<string | null>(null);
    const [activeActionKey, setActiveActionKey] = useState<string | null>(null);

    const parsedRating =
        ratingFilter === "" ? null : Number.parseInt(ratingFilter, 10);
    const parsedFeatured =
        featuredFilter === "true"
            ? true
            : featuredFilter === "false"
                ? false
                : null;

    const listQuery = useReviewsPageQuery({
        page,
        page_size: pageSize,
        search: appliedSearch,
        status: (statusFilter || null) as ReviewStatus | null,
        source: (sourceFilter || null) as ReviewSource | null,
        rating:
            parsedRating !== null && Number.isFinite(parsedRating)
                ? parsedRating
                : null,
        is_featured: parsedFeatured,
        created_from: toStartOfDayIso(createdFrom),
        created_to: toEndOfDayIso(createdTo),
        include_deleted: includeDeleted,
        sort_by: sortBy,
        sort_order: sortOrder,
    });

    const statsQuery = useReviewStatsQuery();

    const approveMutation = useApproveReviewMutation();
    const rejectMutation = useRejectReviewMutation();
    const setFeaturedMutation = useSetReviewFeaturedMutation();
    const deleteMutation = useDeleteReviewMutation();
    const restoreMutation = useRestoreReviewMutation();

    const isMutating =
        approveMutation.isPending ||
        rejectMutation.isPending ||
        setFeaturedMutation.isPending ||
        deleteMutation.isPending ||
        restoreMutation.isPending;

    const visibleItems = useMemo(
        () => listQuery.data?.items ?? [],
        [listQuery.data?.items],
    );

    async function runRowAction(
        key: string,
        fn: () => Promise<unknown>,
        fallbackMessage: string,
    ) {
        setActionError(null);
        setActiveActionKey(key);
        try {
            await fn();
        } catch (err) {
            const message =
                err instanceof Error && err.message.trim()
                    ? err.message
                    : fallbackMessage;
            setActionError(message);
        } finally {
            setActiveActionKey(null);
        }
    }

    function handleApprove(reviewId: string) {
        void runRowAction(
            `${reviewId}:approve`,
            () => approveMutation.mutateAsync(reviewId),
            "Failed to approve review.",
        );
    }

    function handleReject(reviewId: string, reason?: string) {
        void runRowAction(
            `${reviewId}:reject`,
            () =>
                rejectMutation.mutateAsync({
                    reviewId,
                    payload: reason ? { reason } : undefined,
                }),
            "Failed to reject review.",
        );
    }

    function handleToggleFeatured(reviewId: string, isFeatured: boolean) {
        void runRowAction(
            `${reviewId}:featured`,
            () =>
                setFeaturedMutation.mutateAsync({
                    reviewId,
                    payload: { is_featured: isFeatured },
                }),
            "Failed to update featured status.",
        );
    }

    function handleDelete(reviewId: string) {
        void runRowAction(
            `${reviewId}:delete`,
            () => deleteMutation.mutateAsync(reviewId),
            "Failed to delete review.",
        );
    }

    function handleRestore(reviewId: string) {
        void runRowAction(
            `${reviewId}:restore`,
            () => restoreMutation.mutateAsync(reviewId),
            "Failed to restore review.",
        );
    }

    function handleSearchSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (createdFrom && createdTo && createdFrom > createdTo) {
            setActionError("Start date cannot be after end date.");
            return;
        }
        setActionError(null);
        setPage(1);
        setAppliedSearch(searchInput.trim() || null);
    }

    function handleResetFilters() {
        setPage(1);
        setSearchInput("");
        setAppliedSearch(null);
        setStatusFilter("");
        setSourceFilter("");
        setRatingFilter("");
        setFeaturedFilter("");
        setIncludeDeleted(false);
        setCreatedFrom("");
        setCreatedTo("");
        setSortBy("created_at");
        setSortOrder("desc");
        setActionError(null);
    }

    return {
        filters: {
            searchInput,
            statusFilter,
            sourceFilter,
            ratingFilter,
            featuredFilter,
            includeDeleted,
            createdFrom,
            createdTo,
            sortBy,
            sortOrder,
        },
        filterHandlers: {
            onSearchInputChange: setSearchInput,
            onStatusFilterChange: (value: string) => {
                setPage(1);
                setStatusFilter(value as ReviewStatus | "");
            },
            onSourceFilterChange: (value: string) => {
                setPage(1);
                setSourceFilter(value as ReviewSource | "");
            },
            onRatingFilterChange: (value: string) => {
                setPage(1);
                setRatingFilter(value);
            },
            onFeaturedFilterChange: (value: string) => {
                setPage(1);
                setFeaturedFilter(value as FeaturedFilterValue);
            },
            onIncludeDeletedChange: (checked: boolean) => {
                setPage(1);
                setIncludeDeleted(checked);
            },
            onCreatedFromChange: (value: string) => {
                setPage(1);
                setCreatedFrom(value);
            },
            onCreatedToChange: (value: string) => {
                setPage(1);
                setCreatedTo(value);
            },
            onSortByChange: (value: string) => {
                setPage(1);
                setSortBy(value as ReviewSortBy);
            },
            onSortOrderChange: (value: string) => {
                setPage(1);
                setSortOrder(value as ReviewSortOrder);
            },
            onSubmit: handleSearchSubmit,
            onReset: handleResetFilters,
        },
        stats: {
            data: statsQuery.data,
            isLoading: statsQuery.isLoading,
            onSelectStatus: (nextStatus: ReviewStatus | "") => {
                setPage(1);
                setStatusFilter(nextStatus);
            },
        },
        list: {
            data: listQuery.data,
            visibleItems,
            isLoading: listQuery.isLoading,
            isFetching: listQuery.isFetching,
            isError: listQuery.isError,
            error: listQuery.error,
            refetch: listQuery.refetch,
            onPageChange: setPage,
        },
        rowActions: {
            isMutating,
            activeActionKey,
            actionError,
            onApprove: handleApprove,
            onReject: handleReject,
            onToggleFeatured: handleToggleFeatured,
            onDelete: handleDelete,
            onRestore: handleRestore,
        },
    };
}