"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";
import { listAdminFaqCategories, listAdminFaqs } from "../api/faq.api";
import type {
    CreateFaqPayload,
    FaqItem,
    FaqLanguage,
    FaqRecordStatus,
    ListFaqsParams,
    UpdateFaqPayload,
} from "../types/faq.types";
import { useAdminFaqMutations } from "./useAdminFaqMutations";

export type EditorState =
    | { mode: "closed" }
    | { mode: "create"; defaultLanguage?: FaqLanguage }
    | { mode: "edit"; faq: FaqItem };

export type ConfirmActionState =
    | { type: "none" }
    | { type: "delete"; faq: FaqItem }
    | { type: "restore"; faq: FaqItem };

const DEFAULT_PAGE_SIZE = 20;

export function useAdminFaqManager() {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
    const [searchInput, setSearchInput] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [language, setLanguage] = useState<FaqLanguage | undefined>(undefined);
    const [category, setCategory] = useState<string | undefined>(undefined);
    const [statuses, setStatuses] = useState<FaqRecordStatus[]>([]);
    const [includeDeleted, setIncludeDeleted] = useState(false);
    const [editorError, setEditorError] = useState<string | null>(null);
    const [confirmError, setConfirmError] = useState<string | null>(null);

    const [editor, setEditor] = useState<EditorState>({ mode: "closed" });
    const [confirmAction, setConfirmAction] = useState<ConfirmActionState>({
        type: "none",
    });
    const [actionError, setActionError] = useState<string | null>(null);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setDebouncedSearch(searchInput.trim());
            setPage(1);
        }, 250);

        return () => window.clearTimeout(timer);
    }, [searchInput]);

    const normalizedStatuses = useMemo(
        () => [...statuses].sort(),
        [statuses],
    );

    const queryParams = useMemo<ListFaqsParams>(
        () => ({
            page,
            page_size: pageSize,
            search: debouncedSearch || undefined,
            language,
            category,
            status: normalizedStatuses.length ? normalizedStatuses : undefined,
            include_deleted: includeDeleted,
        }),
        [
            page,
            pageSize,
            debouncedSearch,
            language,
            category,
            normalizedStatuses,
            includeDeleted,
        ],
    );

    const listQueryKeyParams = useMemo(
        () => ({
            page,
            page_size: pageSize,
            search: debouncedSearch || undefined,
            language,
            category,
            status: normalizedStatuses.length
                ? normalizedStatuses.join(",")
                : undefined,
            include_deleted: includeDeleted,
        }),
        [
            page,
            pageSize,
            debouncedSearch,
            language,
            category,
            normalizedStatuses,
            includeDeleted,
        ],
    );

    const listQuery = useQuery({
        queryKey: queryKeys.admin.faqList(listQueryKeyParams),
        queryFn: () => listAdminFaqs(queryParams),
        placeholderData: (previous) => previous,
    });

    const categoriesQuery = useQuery({
        queryKey: queryKeys.admin.faqCategories(
            language ? { language } : undefined,
        ),
        queryFn: () => listAdminFaqCategories(language),
    });

    const mutations = useAdminFaqMutations();
    const { createFaq, updateFaq, deleteFaq, restoreFaq } = mutations;

    const toggleStatus = useCallback((status: FaqRecordStatus) => {
        setStatuses((prev) =>
            prev.includes(status)
                ? prev.filter((item) => item !== status)
                : [...prev, status],
        );
        setPage(1);
    }, []);

    const changeLanguage = useCallback((nextLanguage: FaqLanguage | undefined) => {
        setLanguage(nextLanguage);
        setCategory(undefined);
        setPage(1);
    }, []);

    const changeCategory = useCallback((nextCategory: string | undefined) => {
        setCategory(nextCategory);
        setPage(1);
    }, []);

    const toggleIncludeDeleted = useCallback((next: boolean) => {
        setIncludeDeleted(next);
        setPage(1);
    }, []);

    const resetFilters = useCallback(() => {
        setSearchInput("");
        setDebouncedSearch("");
        setLanguage(undefined);
        setCategory(undefined);
        setStatuses([]);
        setIncludeDeleted(false);
        setPage(1);
    }, []);

    const openCreate = useCallback(() => {
        setEditorError(null);
        setEditor({ mode: "create", defaultLanguage: language ?? "en" });
    }, [language]);

    const openEdit = useCallback((faq: FaqItem) => {
        setEditorError(null);
        setEditor({ mode: "edit", faq });
    }, []);

    const closeEditor = useCallback(() => {
        setEditorError(null);
        setEditor({ mode: "closed" });
    }, []);

    const submitEditor = useCallback(
        async (payload: CreateFaqPayload | UpdateFaqPayload) => {
            setEditorError(null);
            try {
                if (editor.mode === "edit") {
                    await updateFaq({ faqId: editor.faq.faq_id, payload });
                } else {
                    await createFaq(payload);
                }
                setEditor({ mode: "closed" });
            } catch (error) {
                setEditorError(
                    error instanceof Error ? error.message : "Failed to save FAQ.",
                );
                throw error;
            }
        },
        [editor, createFaq, updateFaq],
    );

    const requestDelete = useCallback((faq: FaqItem) => {
        setConfirmError(null);
        setConfirmAction({ type: "delete", faq });
    }, []);

    const requestRestore = useCallback((faq: FaqItem) => {
        setConfirmError(null);
        setConfirmAction({ type: "restore", faq });
    }, []);

    const closeConfirm = useCallback(() => {
        setConfirmError(null);
        setConfirmAction({ type: "none" });
    }, []);

    const executeConfirm = useCallback(async () => {
        if (confirmAction.type === "none") return;
        setConfirmError(null);

        try {
            if (confirmAction.type === "delete") {
                await deleteFaq(confirmAction.faq.faq_id);
            } else {
                await restoreFaq(confirmAction.faq.faq_id);
            }
            setConfirmAction({ type: "none" });
        } catch (error) {
            setConfirmError(
                error instanceof Error ? error.message : "Action failed.",
            );
        }
    }, [confirmAction, deleteFaq, restoreFaq]);


    const listErrorMessage =
        listQuery.error instanceof Error ? listQuery.error.message : null;

    return {
        items: listQuery.data?.items ?? [],
        pagination: listQuery.data?.pagination ?? null,
        categories: categoriesQuery.data?.categories ?? [],
        isLoading: listQuery.isLoading,
        isFetching: listQuery.isFetching,
        isError: listQuery.isError,
        errorMessage: listErrorMessage,

        filters: {
            search: searchInput,
            language,
            category,
            statuses,
            includeDeleted,
            page,
            pageSize,
        },
        setSearch: setSearchInput,
        changeLanguage,
        changeCategory,
        toggleStatus,
        toggleIncludeDeleted,
        setPage,
        setPageSize,
        resetFilters,

        editorError,
        editor,
        openCreate,
        openEdit,
        closeEditor,
        submitEditor,
        confirmError,

        confirmAction,
        requestDelete,
        requestRestore,
        closeConfirm,
        executeConfirm,

        mutations,
    };
}