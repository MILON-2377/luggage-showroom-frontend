"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogLoadingState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { useReviewsListController } from "../../hooks/useReviewsListController";
import { ReviewFiltersForm } from "./ReviewFiltersForm";
import { ReviewsTable } from "./ReviewsTable";
import { ReviewStatsBar } from "./ReviewStatsBar";

export function ReviewsListView() {
    const {
        filters,
        filterHandlers,
        stats,
        list,
        rowActions,
    } = useReviewsListController();

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-lg font-semibold text-[var(--foreground)]">
                        Reviews
                    </h1>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Moderate customer reviews, manage featured placements, and control display order.
                    </p>
                </div>

                <Link href="/dashboard/reviews/new">
                    <Button type="button" size="sm">
                        <Plus className="mr-1.5 size-4" aria-hidden="true" />
                        New Review
                    </Button>
                </Link>
            </div>

            <ReviewStatsBar
                stats={stats.data}
                isLoading={stats.isLoading}
                activeStatus={filters.statusFilter}
                onSelectStatus={stats.onSelectStatus}
            />

            {rowActions.actionError && (
                <CatalogErrorState
                    variant="banner"
                    error={rowActions.actionError}
                    fallbackMessage={rowActions.actionError}
                />
            )}

            <ReviewFiltersForm
                filters={filters}
                handlers={filterHandlers}
            />

            {list.isFetching && !list.isLoading && (
                <CatalogLoadingState
                    variant="inline"
                    message="Refreshing reviews..."
                />
            )}

            {list.isLoading ? (
                <CatalogSkeleton variant="table" rows={6} />
            ) : list.isError ? (
                <CatalogErrorState
                    error={list.error}
                    fallbackMessage="Unable to load reviews."
                    onRetry={() => {
                        void list.refetch();
                    }}
                />
            ) : list.visibleItems.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                        No reviews found
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        Adjust search or filter criteria to see matching reviews.
                    </p>
                </div>
            ) : (
                <ReviewsTable
                    items={list.visibleItems}
                    pagination={list.data?.pagination}
                    isFetching={list.isFetching}
                    isMutating={rowActions.isMutating}
                    activeActionKey={rowActions.activeActionKey}
                    onPageChange={list.onPageChange}
                    onApprove={rowActions.onApprove}
                    onReject={rowActions.onReject}
                    onToggleFeatured={rowActions.onToggleFeatured}
                    onDelete={rowActions.onDelete}
                    onRestore={rowActions.onRestore}
                />
            )}
        </div>
    );
}