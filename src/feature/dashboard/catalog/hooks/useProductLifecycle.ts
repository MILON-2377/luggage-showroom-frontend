"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import {
    archiveProducts,
    publishProducts,
    restoreProducts,
    unpublishProducts,
} from "../api/product-lifecycle.api";
import type {
    ProductLifecycleAction,
    ProductLifecycleRequest,
    ProductLifecycleResponse,
} from "../types/product-lifecycle.types";

export const productLifecycleKeys = {
    all: ["dashboard", "catalog", "products"] as const,
};

export type RunProductLifecycleInput = {
    action: ProductLifecycleAction;
    payload: ProductLifecycleRequest;
};

export function collectLifecycleErrors(
    response: ProductLifecycleResponse,
): string[] {
    return response.items
        .filter((item) => !item.success)
        .map((item) => {
            const base =
                item.error_message?.trim() ||
                `Lifecycle action failed for product ${item.product_id}.`;
            return item.error_code ? `[${item.error_code}] ${base}` : base;
        });
}

function executeLifecycleAction({
    action,
    payload,
}: RunProductLifecycleInput): Promise<ProductLifecycleResponse> {
    switch (action) {
        case "publish":
            return publishProducts(payload);
        case "unpublish":
            return unpublishProducts(payload);
        case "archive":
            return archiveProducts(payload);
        case "restore":
            return restoreProducts(payload);
    }
}

export function useProductLifecycleMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: executeLifecycleAction,
        onSuccess: async () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            await queryClient.invalidateQueries({
                queryKey: productLifecycleKeys.all,
            });
        },
    });
}