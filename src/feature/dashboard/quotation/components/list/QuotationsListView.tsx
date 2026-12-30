"use client";

import { Plus } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogLoadingState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { useQuotationsListController } from "../../hooks/useQuotationsListController";
import {
    CancelQuotationDialog,
    CreateQuotationModal,
    ExtendValidityDialog,
    QuotationFiltersForm,
    QuotationsTable,
    QuotationSummaryBar,
} from "../index";

export function QuotationsListView() {
    const {
        filters,
        stats,
        isStatsLoading,
        visibleItems,
        pagination,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
        isMutating,
        activeActionKey,
        actionError,
        modal,
        handlers,
        rowActions,
    } = useQuotationsListController();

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
                    onClick={modal.openCreateModal}
                    className="border-accent/50 bg-accent/15 text-accent hover:bg-accent/25"
                >
                    <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
                    New Quotation
                </Button>
            </div>

            <QuotationSummaryBar
                stats={stats}
                isLoading={isStatsLoading}
                activeStatus={filters.statusFilter}
                onSelectStatus={handlers.handleSelectStatus}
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
                onSubmit={handlers.handleSearchSubmit}
                onReset={handlers.handleResetFilters}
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
                    pagination={pagination}
                    isFetching={isFetching}
                    isMutating={isMutating}
                    activeActionKey={activeActionKey}
                    {...rowActions}
                />
            )}

            {modal.isCreateOpen && (
                <CreateQuotationModal
                    key={modal.createModalKey}
                    open={true}
                    defaultInquiryId={modal.defaultInquiryId}
                    lockInquiryId={modal.lockInquiryId}
                    onClose={modal.closeCreateModal}
                />
            )}

            <ExtendValidityDialog
                quotation={modal.extendTarget}
                onClose={() => modal.setExtendTarget(null)}
            />

            <CancelQuotationDialog
                quotation={modal.cancelTarget}
                onClose={() => modal.setCancelTarget(null)}
            />
        </div>
    );
}