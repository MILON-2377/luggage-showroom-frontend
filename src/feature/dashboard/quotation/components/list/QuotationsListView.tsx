// src/feature/dashboard/quotation/components/list/QuotationsListView.tsx
"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogLoadingState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { useQuotationFilters } from "../../hooks/useQuotationFilters";
import {
    useDeleteQuotationMutation,
    useQuotationsPageQuery,
    useQuotationStatsQuery,
    useRestoreQuotationMutation,
    useSendQuotationMutation,
} from "../../hooks/useQuotations";
import type { QuotationListItemResponse } from "../../types/quotation.types";
import {
    CancelQuotationDialog,
    CreateQuotationModal,
    ExtendValidityDialog,
    QuotationFiltersForm,
    QuotationsTable,
    QuotationSummaryBar,
} from "../index";

export function QuotationsListView() {
    const [page, setPage] = useState<number>(1);
    const [pageSize] = useState<number>(20);

    const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);
    const [extendTarget, setExtendTarget] =
        useState<QuotationListItemResponse | null>(null);
    const [cancelTarget, setCancelTarget] =
        useState<QuotationListItemResponse | null>(null);

    const [actionError, setActionError] = useState<string | null>(null);
    const [activeActionKey, setActiveActionKey] = useState<string | null>(null);

    const filters = useQuotationFilters(() => setPage(1));

    const { data, isLoading, isFetching, isError, error, refetch } =
        useQuotationsPageQuery({
            page,
            page_size: pageSize,
            ...filters.queryFilters,
        });

    const statsQuery = useQuotationStatsQuery();

    const sendMutation = useSendQuotationMutation(
        activeActionKey?.split(":")[0] ?? "",
    );
    const deleteMutation = useDeleteQuotationMutation();
    const restoreMutation = useRestoreQuotationMutation();

    const isMutating =
        sendMutation.isPending ||
        deleteMutation.isPending ||
        restoreMutation.isPending;

    const visibleItems = useMemo(() => data?.items ?? [], [data?.items]);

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

    function handleSearchSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (
            filters.createdFrom &&
            filters.createdTo &&
            filters.createdFrom > filters.createdTo
        ) {
            setActionError("Start date cannot be after end date.");
            return;
        }
        setActionError(null);
        filters.applySearch();
    }

    function handleResetFilters() {
        setActionError(null);
        filters.resetFilters();
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-lg font-semibold text-[var(--foreground)]">
                        Quotations
                    </h1>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Manage quotation drafts, versions, validity windows, customer access tokens, and PDFs.
                    </p>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsCreateOpen(true)}
                    className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                >
                    <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
                    New Quotation
                </Button>
            </div>

            <QuotationSummaryBar
                stats={statsQuery.data}
                isLoading={statsQuery.isLoading}
                activeStatus={filters.statusFilter}
                onSelectStatus={(nextStatus) => {
                    setPage(1);
                    filters.handleStatusChange(nextStatus);
                }}
            />

            {actionError && (
                <CatalogErrorState
                    variant="banner"
                    error={actionError}
                    fallbackMessage={actionError}
                />
            )}

            <QuotationFiltersForm
                searchInput={filters.searchInput}
                statusFilter={filters.statusFilter}
                inquiryIdFilter={filters.inquiryIdFilter}
                expiringDaysInput={filters.expiringDaysInput}
                createdFrom={filters.createdFrom}
                createdTo={filters.createdTo}
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                includeDeleted={filters.includeDeleted}
                onSearchChange={filters.setSearchInput}
                onStatusChange={filters.handleStatusChange}
                onInquiryIdChange={filters.handleInquiryIdChange}
                onExpiringDaysChange={filters.handleExpiringDaysChange}
                onCreatedFromChange={filters.handleCreatedFromChange}
                onCreatedToChange={filters.handleCreatedToChange}
                onSortByChange={filters.handleSortByChange}
                onSortOrderChange={filters.handleSortOrderChange}
                onIncludeDeletedChange={filters.handleIncludeDeletedChange}
                onSubmit={handleSearchSubmit}
                onReset={handleResetFilters}
            />

            {isFetching && !isLoading && (
                <CatalogLoadingState
                    variant="inline"
                    message="Refreshing quotations..."
                />
            )}

            {isLoading ? (
                <CatalogSkeleton variant="table" rows={6} />
            ) : isError ? (
                <CatalogErrorState
                    error={error}
                    fallbackMessage="Unable to load quotations."
                    onRetry={() => {
                        void refetch();
                    }}
                />
            ) : visibleItems.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                        No quotations found
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        Adjust search or filter criteria, or create a new quotation.
                    </p>
                </div>
            ) : (
                <QuotationsTable
                    items={visibleItems}
                    pagination={data?.pagination}
                    isFetching={isFetching}
                    isMutating={isMutating}
                    activeActionKey={activeActionKey}
                    onPageChange={setPage}
                    onSend={(quotationId) =>
                        void runRowAction(
                            `${quotationId}:send`,
                            () => sendMutation.mutateAsync(),
                            "Failed to send quotation.",
                        )
                    }
                    onExtendValidity={setExtendTarget}
                    onCancel={setCancelTarget}
                    onDelete={(quotationId) =>
                        void runRowAction(
                            `${quotationId}:delete`,
                            () => deleteMutation.mutateAsync(quotationId),
                            "Failed to delete quotation.",
                        )
                    }
                    onRestore={(quotationId) =>
                        void runRowAction(
                            `${quotationId}:restore`,
                            () => restoreMutation.mutateAsync(quotationId),
                            "Failed to restore quotation.",
                        )
                    }
                />
            )}

            <CreateQuotationModal
                open={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
            />

            <ExtendValidityDialog
                quotation={extendTarget}
                onClose={() => setExtendTarget(null)}
            />

            <CancelQuotationDialog
                quotation={cancelTarget}
                onClose={() => setCancelTarget(null)}
            />
        </div>
    );
}