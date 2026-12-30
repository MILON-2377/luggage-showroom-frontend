import { publicFetch } from "@/src/lib/api/client";

import type {
    ListPublicProductsParams,
    PublicProductDetail,
    PublicProductListResponse,
} from "../types/product.types";


function buildQueryString(params: ListPublicProductsParams): string {
    const searchParams = new URLSearchParams();

    if (params.limit !== undefined) {
        searchParams.set("limit", String(Math.min(48, Math.max(1, Math.trunc(params.limit)))));
    }
    if (params.cursor) {
        searchParams.set("cursor", params.cursor);
    }
    if (params.q && params.q.trim().length >= 2) {
        searchParams.set("q", params.q.trim().slice(0, 100));
    }
    if (params.category_id) {
        searchParams.set("category_id", params.category_id);
    }
    if (params.include_subcategories !== undefined) {
        searchParams.set(
            "include_subcategories",
            String(params.include_subcategories),
        );
    }
    if (params.is_featured !== undefined && params.is_featured !== null) {
        searchParams.set("is_featured", String(params.is_featured));
    }
    if (
        params.min_price !== undefined &&
        params.min_price !== null &&
        String(params.min_price).trim() !== ""
    ) {
        searchParams.set("min_price", String(params.min_price));
    }
    if (
        params.max_price !== undefined &&
        params.max_price !== null &&
        String(params.max_price).trim() !== ""
    ) {
        searchParams.set("max_price", String(params.max_price));
    }
    if (params.currency) {
        searchParams.set("currency", params.currency.toUpperCase());
    }
    if (params.sort) {
        searchParams.set("sort", params.sort);
    }

    const qs = searchParams.toString();
    return qs ? `?${qs}` : "";
}


export function listPublicProducts(
    params: ListPublicProductsParams = {},
): Promise<PublicProductListResponse> {
    return publicFetch<PublicProductListResponse>(
        `products${buildQueryString(params)}`,
        { cache: "force-cache" },
    );
}

export function getPublicProduct(
    productId: string,
): Promise<PublicProductDetail> {
    return publicFetch<PublicProductDetail>(
        `products/${encodeURIComponent(productId)}`,
        { cache: "force-cache" },
    );
}
