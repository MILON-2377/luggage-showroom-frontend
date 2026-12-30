"use client";

import { useMemo, useState } from "react";

import {
    useAssignInquiryMutation,
    useDeleteInquiryMutation,
    useInquiriesPageQuery,
    useInquirySummaryQuery,
    useRestoreInquiryMutation,
    useUpdateInquiryStatusMutation,
} from "./useInquiries";
import type {
    InquirySource,
    InquiryStatus,
} from "../types/inquiry.types";

export type AttachmentFilterValue = "" | "true" | "false";

function toStartOfDayIso(dateStr: string): string | null {
    if (!dateStr) return null;
    return `${dateStr}T00:00:00Z`;
}

function toEndOfDayIso(dateStr: string): string | null {
    if (!dateStr) return null;
    return `${dateStr}T23:59:59.999Z`;
}

export function useInquiriesListController() {
    const [page, setPage] = useState<number>(1);
    const [pageSize] = useState<number>(20);

    const [searchInput, setSearchInput] = useState<string>("");
    const [appliedSearch, setAppliedSearch] = useState<string | null>(null);

    const [statusFilter, setStatusFilter] = useState<InquiryStatus | "">("");
    const [sourceFilter, setSourceFilter] = useState<InquirySource | "">("");
    const [isUnassignedOnly, setIsUnassignedOnly] = useState<boolean>(false);
    const [assignedToFilter, setAssignedToFilter] = useState<string>("");
    const [attachmentsFilter, setAttachmentsFilter] =
        useState<AttachmentFilterValue>("");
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

    const listQuery = useInquiriesPageQuery({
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

    function handleSelectStatus(nextStatus: InquiryStatus | "") {
        setPage(1);
        setStatusFilter(nextStatus);
    }

    function handleStatusFilterChange(value: string) {
        setPage(1);
        setStatusFilter(value as InquiryStatus | "");
    }

    function handleSourceFilterChange(value: string) {
        setPage(1);
        setSourceFilter(value as InquirySource | "");
    }

    function handleAssignedToFilterChange(value: string) {
        setPage(1);
        setAssignedToFilter(value);
    }

    function handleAttachmentsFilterChange(value: string) {
        setPage(1);
        setAttachmentsFilter(value as AttachmentFilterValue);
    }

    function handleCreatedFromChange(value: string) {
        setPage(1);
        setCreatedFrom(value);
    }

    function handleCreatedToChange(value: string) {
        setPage(1);
        setCreatedTo(value);
    }

    function handleUnassignedOnlyChange(checked: boolean) {
        setPage(1);
        setIsUnassignedOnly(checked);
        if (checked) {
            setAssignedToFilter("");
        }
    }

    return {
        filters: {
            searchInput,
            statusFilter,
            sourceFilter,
            assignedToFilter,
            attachmentsFilter,
            createdFrom,
            createdTo,
            isUnassignedOnly,
        },
        filterHandlers: {
            onSearchInputChange: setSearchInput,
            onStatusFilterChange: handleStatusFilterChange,
            onSourceFilterChange: handleSourceFilterChange,
            onAssignedToFilterChange: handleAssignedToFilterChange,
            onAttachmentsFilterChange: handleAttachmentsFilterChange,
            onCreatedFromChange: handleCreatedFromChange,
            onCreatedToChange: handleCreatedToChange,
            onUnassignedOnlyChange: handleUnassignedOnlyChange,
            onSubmit: handleSearchSubmit,
            onReset: handleResetFilters,
        },
        summary: {
            data: summaryQuery.data,
            isLoading: summaryQuery.isLoading,
            onSelectStatus: handleSelectStatus,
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
            onUpdateStatus: handleUpdateStatus,
            onUnassign: handleUnassign,
            onDelete: handleDelete,
            onRestore: handleRestore,
        },
    };
}