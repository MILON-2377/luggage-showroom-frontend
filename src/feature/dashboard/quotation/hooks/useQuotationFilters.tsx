// src/feature/dashboard/quotation/hooks/useQuotationFilters.ts
"use client";

import { useMemo, useState } from "react";

import type {
    QuotationSortBy,
    QuotationStatus,
    SortOrder,
} from "../types/quotation.types";

function toStartOfDayIso(dateStr: string): string | null {
    if (!dateStr) return null;
    return `${dateStr}T00:00:00Z`;
}

function toEndOfDayIso(dateStr: string): string | null {
    if (!dateStr) return null;
    return `${dateStr}T23:59:59.999Z`;
}

export function useQuotationFilters(onFilterChange?: () => void) {
    const [searchInput, setSearchInput] = useState<string>("");
    const [appliedSearch, setAppliedSearch] = useState<string | null>(null);
    const [statusFilter, setStatusFilter] = useState<QuotationStatus | "">("");
    const [inquiryIdFilter, setInquiryIdFilter] = useState<string>("");
    const [expiringDaysInput, setExpiringDaysInput] = useState<string>("");
    const [includeDeleted, setIncludeDeleted] = useState<boolean>(false);
    const [createdFrom, setCreatedFrom] = useState<string>("");
    const [createdTo, setCreatedTo] = useState<string>("");
    const [sortBy, setSortBy] = useState<QuotationSortBy>("created_at");
    const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

    const parsedExpiringDays = useMemo(() => {
        const num = Number(expiringDaysInput);
        if (!expiringDaysInput.trim() || Number.isNaN(num)) return null;
        return Math.max(1, Math.min(365, Math.trunc(num)));
    }, [expiringDaysInput]);

    const queryFilters = useMemo(
        () => ({
            search: appliedSearch,
            status: statusFilter || null,
            inquiry_id: inquiryIdFilter.trim() || null,
            expiring_within_days: parsedExpiringDays,
            include_deleted: includeDeleted,
            created_from: toStartOfDayIso(createdFrom),
            created_to: toEndOfDayIso(createdTo),
            sort_by: sortBy,
            sort_order: sortOrder,
        }),
        [
            appliedSearch,
            statusFilter,
            inquiryIdFilter,
            parsedExpiringDays,
            includeDeleted,
            createdFrom,
            createdTo,
            sortBy,
            sortOrder,
        ],
    );

    function handleStatusChange(value: QuotationStatus | "") {
        onFilterChange?.();
        setStatusFilter(value);
    }

    function handleInquiryIdChange(value: string) {
        onFilterChange?.();
        setInquiryIdFilter(value);
    }

    function handleExpiringDaysChange(value: string) {
        onFilterChange?.();
        setExpiringDaysInput(value);
    }

    function handleCreatedFromChange(value: string) {
        onFilterChange?.();
        setCreatedFrom(value);
    }

    function handleCreatedToChange(value: string) {
        onFilterChange?.();
        setCreatedTo(value);
    }

    function handleSortByChange(value: QuotationSortBy) {
        onFilterChange?.();
        setSortBy(value);
    }

    function handleSortOrderChange(value: SortOrder) {
        onFilterChange?.();
        setSortOrder(value);
    }

    function handleIncludeDeletedChange(checked: boolean) {
        onFilterChange?.();
        setIncludeDeleted(checked);
    }

    function applySearch() {
        onFilterChange?.();
        setAppliedSearch(searchInput.trim() || null);
    }

    function resetFilters() {
        onFilterChange?.();
        setSearchInput("");
        setAppliedSearch(null);
        setStatusFilter("");
        setInquiryIdFilter("");
        setExpiringDaysInput("");
        setIncludeDeleted(false);
        setCreatedFrom("");
        setCreatedTo("");
        setSortBy("created_at");
        setSortOrder("desc");
    }

    return {
        searchInput,
        statusFilter,
        inquiryIdFilter,
        expiringDaysInput,
        includeDeleted,
        createdFrom,
        createdTo,
        sortBy,
        sortOrder,
        queryFilters,
        setSearchInput,
        handleStatusChange,
        handleInquiryIdChange,
        handleExpiringDaysChange,
        handleCreatedFromChange,
        handleCreatedToChange,
        handleSortByChange,
        handleSortOrderChange,
        handleIncludeDeletedChange,
        applySearch,
        resetFilters,
    };
}