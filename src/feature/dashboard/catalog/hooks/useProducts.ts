"use client";

import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import {
    createProduct,
    getProductById,
    listProducts,
    updateProduct,
} from "../api/product.api";
import type {
    CreateProductRequest,
    ListProductsParams,
    UpdateProductRequest,
} from "../types/product.types";

export const productKeys = {
    all: ["catalog", "products"] as const,
    lists: () => [...productKeys.all, "list"] as const,
    list: (params: ListProductsParams) => [...productKeys.lists(), params] as const,
    details: () => [...productKeys.all, "detail"] as const,
    detail: (productId: string) => [...productKeys.details(), productId] as const,
};

export function useProductsPageQuery(params: ListProductsParams = {}) {
    const normalizedParams: ListProductsParams = {
        page: params.page ?? 1,
        page_size: params.page_size ?? 20,
        search: params.search ?? null,
        status: params.status ?? null,
        category_id: params.category_id ?? null,
        include_subcategories: params.include_subcategories ?? false,
        is_featured: params.is_featured ?? null,
        sort_by: params.sort_by ?? "display_order",
        sort_direction: params.sort_direction ?? "asc",
    };

    return useQuery({
        queryKey: productKeys.list(normalizedParams),
        queryFn: ({ signal }) => listProducts(normalizedParams, signal),
        placeholderData: (previousData) => previousData,
    });
}

export function useProductDetailQuery(productId: string) {
    return useQuery({
        queryKey: productKeys.detail(productId),
        queryFn: ({ signal }) => getProductById(productId, signal),
        enabled: Boolean(productId),
    });
}

export function useCreateProductMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateProductRequest) => createProduct(payload),
        onSuccess: async () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            await queryClient.invalidateQueries({ queryKey: productKeys.lists() });
        },
    });
}

export function useUpdateProductMutation(productId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UpdateProductRequest) =>
            updateProduct(productId, payload),
        onSuccess: async () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard() });
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: productKeys.lists() }),
                queryClient.invalidateQueries({ queryKey: productKeys.detail(productId) }),
            ]);
        },
    });
}