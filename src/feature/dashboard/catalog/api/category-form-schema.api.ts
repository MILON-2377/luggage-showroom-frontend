
import { adminFetch } from "@/src/lib/api/client";

import type {
    ActiveProductCategoryListResponse,
    ProductCategoryFormSchemaResponse,
} from "../types/category-form-schema.types";

const ACTIVE_CATEGORIES_ENDPOINT = "catalog/categories/active";
const CATALOG_CATEGORIES_BASE = "catalog/categories";

export function listActiveProductCategories(
    signal?: AbortSignal,
): Promise<ActiveProductCategoryListResponse> {
    return adminFetch<ActiveProductCategoryListResponse>(
        ACTIVE_CATEGORIES_ENDPOINT,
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
    const encodedId = encodeURIComponent(categoryId.trim());
    return adminFetch<ProductCategoryFormSchemaResponse>(
        `${CATALOG_CATEGORIES_BASE}/${encodedId}/product-form-schema`,
        {
            method: "GET",
            signal,
        },
    );
}