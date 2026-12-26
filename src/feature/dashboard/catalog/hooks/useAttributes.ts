"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
    createAttribute,
    deleteAttribute,
    getAttributeById,
    listAttributes,
    updateAttribute,
} from "../api/attribute.api";
import type {
    CreateProductAttributeRequest,
    ListAttributesParams,
    ProductAttributeListItemResponse,
    ProductAttributeListResponse,
    UpdateProductAttributeRequest,
} from "../types/attribute.types";

export const attributeQueryKeys = {
    all: ["dashboard", "catalog", "attributes"] as const,
    lists: () => [...attributeQueryKeys.all, "list"] as const,
    list: (params?: ListAttributesParams) =>
        [...attributeQueryKeys.lists(), params ?? {}] as const,
    details: () => [...attributeQueryKeys.all, "detail"] as const,
    detail: (attributeId: string) =>
        [...attributeQueryKeys.details(), attributeId] as const,
};

function normalizeAttributes(
    response: ProductAttributeListResponse | ProductAttributeListItemResponse[],
): ProductAttributeListItemResponse[] {
    if (Array.isArray(response)) {
        return response;
    }

    if (response && Array.isArray(response.items)) {
        return response.items;
    }

    return [];
}

export function useAttributesQuery(params?: ListAttributesParams, enabled = true) {
    return useQuery({
        queryKey: attributeQueryKeys.list(params),
        queryFn: ({ signal }) => listAttributes(params, signal),
        enabled,
        select: normalizeAttributes,
    });
}

export function useAttributesPageQuery(params?: ListAttributesParams) {
    return useQuery({
        queryKey: [...attributeQueryKeys.list(params), "page"] as const,
        queryFn: ({ signal }) => listAttributes(params, signal),
    });
}

export function useAttributeDetailQuery(attributeId: string | undefined) {
    const trimmedId = attributeId?.trim() ?? "";

    return useQuery({
        queryKey: attributeQueryKeys.detail(trimmedId),
        queryFn: ({ signal }) => getAttributeById(trimmedId, signal),
        enabled: Boolean(trimmedId),
    });
}

export function useCreateAttributeMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateProductAttributeRequest) =>
            createAttribute(payload),
        onSuccess: (created) => {
            if (created?.attribute_id) {
                queryClient.setQueryData(
                    attributeQueryKeys.detail(created.attribute_id),
                    created,
                );
            }
            void queryClient.invalidateQueries({
                queryKey: attributeQueryKeys.lists(),
            });
        },
    });
}

export function useUpdateAttributeMutation(attributeId: string) {
    const queryClient = useQueryClient();
    const trimmedId = attributeId.trim();

    return useMutation({
        mutationFn: (payload: UpdateProductAttributeRequest) =>
            updateAttribute(trimmedId, payload),
        onSuccess: (updated) => {
            const targetId = updated?.attribute_id?.trim() || trimmedId;
            if (targetId) {
                queryClient.setQueryData(
                    attributeQueryKeys.detail(targetId),
                    updated,
                );
            }
            void queryClient.invalidateQueries({
                queryKey: attributeQueryKeys.lists(),
            });
        },
    });
}

export function useDeleteAttributeMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (attributeId: string) => deleteAttribute(attributeId),
        onSuccess: (_data, attributeId) => {
            const trimmedId = attributeId.trim();
            if (trimmedId) {
                queryClient.removeQueries({
                    queryKey: attributeQueryKeys.detail(trimmedId),
                });
            }
            void queryClient.invalidateQueries({
                queryKey: attributeQueryKeys.lists(),
            });
        },
    });
}
