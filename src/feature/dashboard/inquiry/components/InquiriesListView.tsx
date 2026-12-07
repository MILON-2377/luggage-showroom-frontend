"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
    FormCheckbox,
    FormField,
    FormSection,
    FormSelect,
} from "@/src/feature/common/components/form";
import {
    CatalogErrorState,
    CatalogLoadingState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import {
    INQUIRY_ATTACHMENT_FILTER_OPTIONS,
    INQUIRY_SOURCE_FILTER_OPTIONS,
    INQUIRY_STATUS_FILTER_OPTIONS,
} from "../constants/inquiry.constants";
import {
    useAssignInquiryMutation,
    useDeleteInquiryMutation,
    useInquiriesPageQuery,
    useInquirySummaryQuery,
    useRestoreInquiryMutation,
    useUpdateInquiryStatusMutation,
} from "../hooks/useInquiries";
import type {
    InquirySource,
    InquiryStatus,
} from "../types/inquiry.types";
import { InquiryRow } from "./InquiryRow";
import { InquirySummaryBar } from "./InquirySummaryBar";

function toStartOfDayIso(dateStr: string): string | null {
    if (!dateStr) return null;
    return `${dateStr}T00:00:00Z`;
}

function toEndOfDayIso(dateStr: string): string | null {
    if (!dateStr) return null;
    return `${dateStr}T23:59:59.999Z`;
}

export function InquiriesListView() {
    const [page, setPage] = useState<number>(1);
    const [pageSize] = useState<number>(20);

    const [searchInput, setSearchInput] = useState<string>("");
    const [appliedSearch, setAppliedSearch] = useState<string | null>(null);

    const [statusFilter, setStatusFilter] = useState<InquiryStatus | "">("");
    const [sourceFilter, setSourceFilter] = useState<InquirySource | "">("");
    const [isUnassignedOnly, setIsUnassignedOnly] = useState<boolean>(false);
    const [assignedToFilter, setAssignedToFilter] = useState<string>("");
    const [attachmentsFilter, setAttachmentsFilter] = useState<"" | "true" | "false">("");
    const [createdFrom, setCreatedFrom] = useState<string>("");
    const [createdTo, setCreatedTo] = useState<string>("");

    const [actionError, setActionError] = useState<string | null>(null);
    const [activeActionKey, setActiveActionKey] = useState<string | null>(null);

    const parsedHasAttachments =
        attachmentsFilter === "true"
            ? true
            : attachmentsFilter === "false"
                ? false
                : null;

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useInquiriesPageQuery({
        page,
        page_size: pageSize,
        search: appliedSearch,
        status: statusFilter ? [statusFilter] : undefined,
        source: (sourceFilter || null) as InquirySource | null,
        assigned_to: isUnassignedOnly ? null : assignedToFilter.trim() || null,
        unassigned: isUnassignedOnly,
        created_from: toStartOfDayIso(createdFrom),
        created_to: toEndOfDayIso(createdTo),
        has_attachments: parsedHasAttachments,
    });

    const summaryQuery = useInquirySummaryQuery();

    const updateStatusMutation = useUpdateInquiryStatusMutation();
    const assignMutation = useAssignInquiryMutation();
    const deleteMutation = useDeleteInquiryMutation();
    const restoreMutation = useRestoreInquiryMutation();

    const isMutating =
        updateStatusMutation.isPending ||
        assignMutation.isPending ||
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

    function handleUpdateStatus(inquiryId: string, status: InquiryStatus) {
        void runRowAction(
            `${inquiryId}:status:${status}`,
            () =>
                updateStatusMutation.mutateAsync({
                    inquiryId,
                    payload: { status },
                }),
            "Failed to update inquiry status.",
        );
    }

    function handleUnassign(inquiryId: string) {
        void runRowAction(
            `${inquiryId}:unassign`,
            () =>
                assignMutation.mutateAsync({
                    inquiryId,
                    payload: { assigned_to: null },
                }),
            "Failed to unassign inquiry.",
        );
    }

    function handleDelete(inquiryId: string) {
        void runRowAction(
            `${inquiryId}:delete`,
            () => deleteMutation.mutateAsync(inquiryId),
            "Failed to delete inquiry.",
        );
    }

    function handleRestore(inquiryId: string) {
        void runRowAction(
            `${inquiryId}:restore`,
            () => restoreMutation.mutateAsync(inquiryId),
            "Failed to restore inquiry.",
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
        setIsUnassignedOnly(false);
        setAssignedToFilter("");
        setAttachmentsFilter("");
        setCreatedFrom("");
        setCreatedTo("");
        setActionError(null);
    }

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
                summary={summaryQuery.data}
                isLoading={summaryQuery.isLoading}
                activeStatus={statusFilter}
                onSelectStatus={(nextStatus) => {
                    setPage(1);
                    setStatusFilter(nextStatus);
                }}
            />

            {actionError && (
                <CatalogErrorState
                    variant="banner"
                    error={actionError}
                    fallbackMessage={actionError}
                />
            )}

            <form onSubmit={handleSearchSubmit}>
                <FormSection
                    title="Filter Inquiries"
                    description="Narrow inquiries by keyword, status, source, assignee, attachments, or date range."
                    action={
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={handleResetFilters}
                            >
                                Reset
                            </Button>
                            <Button
                                type="submit"
                                variant="outline"
                                size="sm"
                                className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                            >
                                Apply Filters
                            </Button>
                        </div>
                    }
                >
                    <div className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <FormField
                                label="Search"
                                className="sm:col-span-2"
                            >
                                {(fieldProps) => (
                                    <div className="relative">
                                        <Search
                                            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
                                            aria-hidden="true"
                                        />
                                        <Input
                                            {...fieldProps}
                                            value={searchInput}
                                            onChange={(e) =>
                                                setSearchInput(e.target.value)
                                            }
                                            placeholder="Inquiry #, customer, company, email, or subject..."
                                            className="pl-8"
                                        />
                                    </div>
                                )}
                            </FormField>

                            <FormField label="Status">
                                {(fieldProps) => (
                                    <FormSelect
                                        {...fieldProps}
                                        value={statusFilter}
                                        onChange={(value) => {
                                            setPage(1);
                                            setStatusFilter(
                                                value as InquiryStatus | "",
                                            );
                                        }}
                                        options={INQUIRY_STATUS_FILTER_OPTIONS}
                                    />
                                )}
                            </FormField>

                            <FormField label="Source">
                                {(fieldProps) => (
                                    <FormSelect
                                        {...fieldProps}
                                        value={sourceFilter}
                                        onChange={(value) => {
                                            setPage(1);
                                            setSourceFilter(
                                                value as InquirySource | "",
                                            );
                                        }}
                                        options={INQUIRY_SOURCE_FILTER_OPTIONS}
                                    />
                                )}
                            </FormField>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                            <FormField label="Assignee Admin UUID">
                                {(fieldProps) => (
                                    <Input
                                        {...fieldProps}
                                        value={assignedToFilter}
                                        disabled={isUnassignedOnly}
                                        onChange={(e) => {
                                            setPage(1);
                                            setAssignedToFilter(e.target.value);
                                        }}
                                        placeholder="Enter Admin UUID..."
                                    />
                                )}
                            </FormField>

                            <FormField label="Attachments">
                                {(fieldProps) => (
                                    <FormSelect
                                        {...fieldProps}
                                        value={attachmentsFilter}
                                        onChange={(value) => {
                                            setPage(1);
                                            setAttachmentsFilter(
                                                value as "" | "true" | "false",
                                            );
                                        }}
                                        options={
                                            INQUIRY_ATTACHMENT_FILTER_OPTIONS
                                        }
                                    />
                                )}
                            </FormField>

                            <FormField label="Created From">
                                {(fieldProps) => (
                                    <Input
                                        {...fieldProps}
                                        type="date"
                                        value={createdFrom}
                                        onChange={(e) => {
                                            setPage(1);
                                            setCreatedFrom(e.target.value);
                                        }}
                                    />
                                )}
                            </FormField>

                            <FormField label="Created To">
                                {(fieldProps) => (
                                    <Input
                                        {...fieldProps}
                                        type="date"
                                        value={createdTo}
                                        onChange={(e) => {
                                            setPage(1);
                                            setCreatedTo(e.target.value);
                                        }}
                                    />
                                )}
                            </FormField>

                            <div className="flex items-end">
                                <FormCheckbox
                                    label="Unassigned Only"
                                    description="Show inquiries without an owner"
                                    checked={isUnassignedOnly}
                                    onChange={(checked) => {
                                        setPage(1);
                                        setIsUnassignedOnly(checked);
                                        if (checked) {
                                            setAssignedToFilter("");
                                        }
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </FormSection>
            </form>

            {isFetching && !isLoading && (
                <CatalogLoadingState
                    variant="inline"
                    message="Refreshing inquiries..."
                />
            )}

            {isLoading ? (
                <CatalogSkeleton variant="table" rows={6} />
            ) : isError ? (
                <CatalogErrorState
                    error={error}
                    fallbackMessage="Unable to load inquiries."
                    onRetry={() => {
                        void refetch();
                    }}
                />
            ) : visibleItems.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                        No inquiries found
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        Adjust search or filter criteria to see matching inquiries.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="overflow-x-auto md:overflow-visible rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                        <table className="w-full border-collapse text-left text-xs">
                            <thead>
                                <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                                    <th className="px-4 py-3 font-medium">
                                        Inquiry #
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Customer
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Subject &amp; Meta
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 font-medium">
                                        Assignee
                                    </th>
                                    <th className="px-4 py-3 text-right font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                {visibleItems.map((item) => (
                                    <InquiryRow
                                        key={item.inquiry_id}
                                        item={item}
                                        isMutating={isMutating}
                                        activeActionKey={activeActionKey}
                                        onUpdateStatus={handleUpdateStatus}
                                        onUnassign={handleUnassign}
                                        onDelete={handleDelete}
                                        onRestore={handleRestore}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {data && (
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs">
                            <span className="text-[var(--muted-foreground)]">
                                Page {data.pagination.page} of{" "}
                                {Math.max(1, data.pagination.total_pages)} (
                                {data.pagination.total_items} total)
                            </span>

                            <div className="flex items-center gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={
                                        !data.pagination.has_previous ||
                                        isFetching
                                    }
                                    onClick={() =>
                                        setPage((p) => Math.max(1, p - 1))
                                    }
                                >
                                    Previous
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={
                                        !data.pagination.has_next || isFetching
                                    }
                                    onClick={() => setPage((p) => p + 1)}
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}