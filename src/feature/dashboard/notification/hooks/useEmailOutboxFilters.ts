"use client";

import { useState } from "react";

import type {
    AdminEmailOutboxListParams,
    EmailOutboxStatus,
} from "../types/notification.types";

export function useEmailOutboxFilters(initialPageSize = 20) {
    const [status, setStatus] = useState<EmailOutboxStatus | "">("");
    const [provider, setProvider] = useState("");
    const [page, setPage] = useState(1);

    const params: AdminEmailOutboxListParams = {
        page,
        page_size: initialPageSize,
        status: status || null,
        provider: provider.trim() || null,
    };

    function resetFilters() {
        setStatus("");
        setProvider("");
        setPage(1);
    }

    return {
        status,
        setStatus: (value: EmailOutboxStatus | "") => {
            setStatus(value);
            setPage(1);
        },
        provider,
        setProvider: (value: string) => {
            setProvider(value);
            setPage(1);
        },
        page,
        setPage,
        params,
        resetFilters,
    };
}