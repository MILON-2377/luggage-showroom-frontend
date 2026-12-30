// src/feature/dashboard/catalog/hooks/useCategoryFormSchema.ts

"use client";

import { useQuery } from "@tanstack/react-query";

import {
    getCategoryProductFormSchema,
    listActiveProductCategories,
} from "../api/category-form-schema.api";

export const categoryFormSchemaKeys = {
    all: ["dashboard", "catalog", "category-form-schema"] as const,
    activeCategories: () =>
        [...categoryFormSchemaKeys.all, "active-categories"] as const,
    schema: (categoryId: string) =>
        [...categoryFormSchemaKeys.all, "schema", categoryId] as const,
};

export function useActiveProductCategoriesQuery() {
    return useQuery({
        queryKey: categoryFormSchemaKeys.activeCategories(),
        queryFn: ({ signal }) => listActiveProductCategories(signal),
        staleTime: 60_000,
    });
}

export function useCategoryProductFormSchemaQuery(categoryId: string) {
    const trimmedCategoryId = categoryId.trim();

    return useQuery({
        queryKey: categoryFormSchemaKeys.schema(trimmedCategoryId),
        queryFn: ({ signal }) =>
            getCategoryProductFormSchema(trimmedCategoryId, signal),
        enabled: trimmedCategoryId.length > 0,
        staleTime: 60_000,
    });
}