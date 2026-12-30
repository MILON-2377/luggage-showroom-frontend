"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";
import {
    createAdminFaq,
    deleteAdminFaq,
    restoreAdminFaq,
    updateAdminFaq,
} from "../api/faq.api";
import type { CreateFaqPayload, UpdateFaqPayload } from "../types/faq.types";

export function useAdminFaqMutations() {
    const queryClient = useQueryClient();

    const invalidateFaqQueries = async (faqId?: string) => {
        await Promise.all([
            queryClient.invalidateQueries({ queryKey: queryKeys.admin.faqs() }),
            ...(faqId
                ? [
                      queryClient.invalidateQueries({
                          queryKey: queryKeys.admin.faq(faqId),
                      }),
                  ]
                : []),
        ]);
    };

    const createMutation = useMutation({
        mutationFn: (payload: CreateFaqPayload) => createAdminFaq(payload),
        onSuccess: (created) => invalidateFaqQueries(created.faq_id),
    });

    const updateMutation = useMutation({
        mutationFn: ({
            faqId,
            payload,
        }: {
            faqId: string;
            payload: UpdateFaqPayload;
        }) => updateAdminFaq(faqId, payload),
        onSuccess: (updated) => invalidateFaqQueries(updated.faq_id),
    });

    const deleteMutation = useMutation({
        mutationFn: (faqId: string) => deleteAdminFaq(faqId),
        onSuccess: async (_, faqId) => {
            queryClient.removeQueries({ queryKey: queryKeys.admin.faq(faqId) });
            await invalidateFaqQueries();
        },
    });

    const restoreMutation = useMutation({
        mutationFn: (faqId: string) => restoreAdminFaq(faqId),
        onSuccess: (restored) => invalidateFaqQueries(restored.faq_id),
    });

    return {
        createFaq: createMutation.mutateAsync,
        updateFaq: updateMutation.mutateAsync,
        deleteFaq: deleteMutation.mutateAsync,
        restoreFaq: restoreMutation.mutateAsync,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
        isRestoring: restoreMutation.isPending,
        isMutating:
            createMutation.isPending ||
            updateMutation.isPending ||
            deleteMutation.isPending ||
            restoreMutation.isPending,
    };
}