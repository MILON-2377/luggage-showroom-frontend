"use client";

import {
    CatalogErrorState,
    CatalogLoadingState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { useInquiriesListController } from "../../hooks/useInquiriesListController";
import { InquirySummaryBar } from "./InquirySummaryBar";
import { InquiriesTable } from "./InquiriesTable";
import { InquiryFiltersForm } from "./InquiryFiltersForm";

export function InquiriesListView() {
    const {
        filters,
        filterHandlers,
        summary,
        list,
        rowActions,
    } = useInquiriesListController();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-lg font-semibold text-[var(--foreground)]">
                    Inquiries
                </h1>
                <p className="text-xs text-[var(--muted-foreground)]">
                    Review customer inquiries, update lead status, assign owners, and manage attachments.
                </p>
            </div>

            <InquirySummaryBar
                summary={summary.data}
                isLoading={summary.isLoading}
                activeStatus={filters.statusFilter}
                onSelectStatus={summary.onSelectStatus}
            />

            {rowActions.actionError && (
                <CatalogErrorState
                    variant="banner"
                    error={rowActions.actionError}
                    fallbackMessage={rowActions.actionError}
                />
            )}

            <InquiryFiltersForm
                searchInput={filters.searchInput}
                statusFilter={filters.statusFilter}
                sourceFilter={filters.sourceFilter}
                assignedToFilter={filters.assignedToFilter}
                attachmentsFilter={filters.attachmentsFilter}
                createdFrom={filters.createdFrom}
                createdTo={filters.createdTo}
                isUnassignedOnly={filters.isUnassignedOnly}
                onSearchInputChange={filterHandlers.onSearchInputChange}
                onStatusFilterChange={filterHandlers.onStatusFilterChange}
                onSourceFilterChange={filterHandlers.onSourceFilterChange}
                onAssignedToFilterChange={filterHandlers.onAssignedToFilterChange}
                onAttachmentsFilterChange={filterHandlers.onAttachmentsFilterChange}
                onCreatedFromChange={filterHandlers.onCreatedFromChange}
                onCreatedToChange={filterHandlers.onCreatedToChange}
                onUnassignedOnlyChange={filterHandlers.onUnassignedOnlyChange}
                onSubmit={filterHandlers.onSubmit}
                onReset={filterHandlers.onReset}
            />

            {list.isFetching && !list.isLoading && (
                <CatalogLoadingState
                    variant="inline"
                    message="Refreshing inquiries..."
                />
            )}

            {list.isLoading ? (
                <CatalogSkeleton variant="table" rows={6} />
            ) : list.isError ? (
                <CatalogErrorState
                    error={list.error}
                    fallbackMessage="Unable to load inquiries."
                    onRetry={() => {
                        void list.refetch();
                    }}
                />
            ) : list.visibleItems.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                        No inquiries found
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        Adjust search or filter criteria to see matching inquiries.
                    </p>
                </div>
            ) : (
                <InquiriesTable
                    items={list.visibleItems}
                    pagination={list.data?.pagination}
                    isFetching={list.isFetching}
                    isMutating={rowActions.isMutating}
                    activeActionKey={rowActions.activeActionKey}
                    onPageChange={list.onPageChange}
                    onUpdateStatus={rowActions.onUpdateStatus}
                    onUnassign={rowActions.onUnassign}
                    onDelete={rowActions.onDelete}
                    onRestore={rowActions.onRestore}
                />
            )}
        </div>
    );
}