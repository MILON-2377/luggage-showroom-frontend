import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    ActiveProductCategoryListResponse,
    ProductCategoryFormSchemaResponse,
} from "../types/category-form-schema.types";

export function listActiveProductCategories(
    signal?: AbortSignal,
): Promise<ActiveProductCategoryListResponse> {
    return adminFetch<ActiveProductCategoryListResponse>(
        ADMIN_ENDPOINTS.categories.active,
        {
            method: "GET",
            signal,
        },
    );
}

export function getCategoryProductFormSchema(
    categoryId: string,
    signal?: AbortSignal,
): Promise<ProductCategoryFormSchemaResponse> {
    return adminFetch<ProductCategoryFormSchemaResponse>(
        ADMIN_ENDPOINTS.categories.productFormSchema(categoryId),
        {
            method: "GET",
            signal,
        },
    );
}