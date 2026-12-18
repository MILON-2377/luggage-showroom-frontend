"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { QuotationListItemResponse } from "../types/quotation.types";
import { useQuotationFilters } from "./useQuotationFilters";
import {
    useDeleteQuotationMutation,
    useQuotationsPageQuery,
    useQuotationStatsQuery,
    useRestoreQuotationMutation,
    useSendQuotationMutation,
} from "./useQuotations";

const PAGE_SIZE = 20;

function sanitizeInquiryId(raw: string | null): string {
    const trimmed = raw?.trim() ?? "";
    if (!trimmed || trimmed === "undefined" || trimmed === "null") {
        return "";
    }
    return trimmed;
}

export function useQuotationsListController() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [page, setPage] = useState<number>(1);
    const [isLocalCreateOpen, setIsLocalCreateOpen] = useState<boolean>(false);
    const [extendTarget, setExtendTarget] =
        useState<QuotationListItemResponse | null>(null);
    const [cancelTarget, setCancelTarget] =
        useState<QuotationListItemResponse | null>(null);
    const [sendTargetId, setSendTargetId] = useState<string>("");

    const [actionError, setActionError] = useState<string | null>(null);
    const [activeActionKey, setActiveActionKey] = useState<string | null>(null);

    const isUrlCreateOpen = searchParams.get("create") === "1";
    const urlInquiryId = sanitizeInquiryId(searchParams.get("inquiryId"));

    const isCreateOpen = isLocalCreateOpen || isUrlCreateOpen;
    const defaultInquiryId = isUrlCreateOpen ? urlInquiryId : "";
    const lockInquiryId = isUrlCreateOpen && Boolean(defaultInquiryId);
    const createModalKey = `create-${defaultInquiryId || "manual"}`;

    const filters = useQuotationFilters(() => setPage(1));

    const { data, isLoading, isFetching, isError, error, refetch } =
        useQuotationsPageQuery({
            page,
            page_size: PAGE_SIZE,
            ...filters.queryFilters,
        });

    const statsQuery = useQuotationStatsQuery();

    const sendMutation = useSendQuotationMutation(sendTargetId);
    const deleteMutation = useDeleteQuotationMutation();
    const restoreMutation = useRestoreQuotationMutation();

    const isMutating =
        sendMutation.isPending ||
        deleteMutation.isPending ||
        restoreMutation.isPending;

    const visibleItems = useMemo(() => data?.items ?? [], [data?.items]);

    function openCreateModal() {
        setActionError(null);
        setIsLocalCreateOpen(true);
    }

    function closeCreateModal() {
        setIsLocalCreateOpen(false);

        if (isUrlCreateOpen || searchParams.has("inquiryId")) {
            const next = new URLSearchParams(searchParams.toString());
            next.delete("create");
            next.delete("inquiryId");
            const query = next.toString();
            router.replace(query ? `${pathname}?${query}` : pathname, {
                scroll: false,
            });
        }
    }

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
            setSendTargetId("");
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

    function handleSelectStatus(nextStatus: Parameters<typeof filters.handleStatusChange>[0]) {
        setPage(1);
        filters.handleStatusChange(nextStatus);
    }

    const rowActions = {
        onPageChange: setPage,
        onSend: (quotationId: string) => {
            setSendTargetId(quotationId);
            void runRowAction(
                `${quotationId}:send`,
                () => sendMutation.mutateAsync(),
                "Failed to send quotation.",
            );
        },
        onExtendValidity: setExtendTarget,
        onCancel: setCancelTarget,
        onDelete: (quotationId: string) =>
            void runRowAction(
                `${quotationId}:delete`,
                () => deleteMutation.mutateAsync(quotationId),
                "Failed to delete quotation.",
            ),
        onRestore: (quotationId: string) =>
            void runRowAction(
                `${quotationId}:restore`,
                () => restoreMutation.mutateAsync(quotationId),
                "Failed to restore quotation.",
            ),
    };

    return {
        filters,
        stats: statsQuery.data,
        isStatsLoading: statsQuery.isLoading,
        visibleItems,
        pagination: data?.pagination,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
        isMutating,
        activeActionKey,
        actionError,
        modal: {
            isCreateOpen,
            createModalKey,
            defaultInquiryId,
            lockInquiryId,
            openCreateModal,
            closeCreateModal,
            extendTarget,
            setExtendTarget,
            cancelTarget,
            setCancelTarget,
        },
        handlers: {
            handleSearchSubmit,
            handleResetFilters,
            handleSelectStatus,
        },
        rowActions,
    };
}