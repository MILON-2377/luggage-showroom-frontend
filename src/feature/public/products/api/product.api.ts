import type {
    ListPublicProductsParams,
    PublicProductDetail,
    PublicProductListResponse,
} from "../types/product.types";

const PUBLIC_PRODUCT_PROXY_BASE = "/api/server/public/products";

function buildQueryString(params: ListPublicProductsParams): string {
    const searchParams = new URLSearchParams();

    if (params.limit !== undefined) {
        searchParams.set("limit", String(params.limit));
    }
    if (params.cursor) {
        searchParams.set("cursor", params.cursor);
    }
    if (params.q && params.q.trim().length >= 2) {
        searchParams.set("q", params.q.trim());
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

async function parseJsonOrThrow<T>(
    response: Response,
    fallbackMessage: string,
): Promise<T> {
    if (!response.ok) {
        let message = fallbackMessage;
        try {
            const body = (await response.json()) as {
                detail?: string;
                message?: string;
            };
            if (typeof body.detail === "string" && body.detail.trim()) {
                message = body.detail;
            } else if (typeof body.message === "string" && body.message.trim()) {
                message = body.message;
            }
        } catch {
            // Keep fallbackMessage when response body is not JSON
        }
        throw new Error(message);
    }

    return (await response.json()) as T;
}

export async function listPublicProducts(
    params: ListPublicProductsParams = {},
): Promise<PublicProductListResponse> {
    const response = await fetch(
        `${PUBLIC_PRODUCT_PROXY_BASE}${buildQueryString(params)}`,
        {
            method: "GET",
            cache: "no-store",
        },
    );

    return parseJsonOrThrow<PublicProductListResponse>(
        response,
        "Unable to load catalog products.",
    );
}

export async function getPublicProduct(
    productId: string,
): Promise<PublicProductDetail> {
    const response = await fetch(
        `${PUBLIC_PRODUCT_PROXY_BASE}/${encodeURIComponent(productId)}`,
        {
            method: "GET",
            cache: "no-store",
        },
    );

    return parseJsonOrThrow<PublicProductDetail>(
        response,
        "Unable to load product details.",
    );
}