"use client";

import { useState } from "react";

import { useRetryEmailOutbox } from "./useNotifications";

export function useEmailOutboxActions() {
    const retryMutation = useRetryEmailOutbox();
    const [activeRetryId, setActiveRetryId] = useState<string | null>(null);
    const [retryErrorId, setRetryErrorId] = useState<string | null>(null);

    function handleRetry(emailOutboxId: string) {
        setActiveRetryId(emailOutboxId);
        setRetryErrorId(null);
        retryMutation.reset();

        retryMutation.mutate(emailOutboxId, {
            onError: () => setRetryErrorId(emailOutboxId),
            onSettled: () => setActiveRetryId(null),
        });
    }

    function clearRetryError() {
        retryMutation.reset();
        setRetryErrorId(null);
    }

    return {
        activeRetryId,
        retryErrorId,
        isPending: retryMutation.isPending,
        isError: retryMutation.isError,
        error: retryMutation.error,
        handleRetry,
        clearRetryError,
    };
}