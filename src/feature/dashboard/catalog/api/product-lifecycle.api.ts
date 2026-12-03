
import { adminFetch } from "@/src/lib/api/client";

import type {
    ProductLifecycleAction,
    ProductLifecycleRequest,
    ProductLifecycleResponse,
} from "../types/product-lifecycle.types";

const CATALOG_PRODUCTS_BASE = "catalog/products";

function normalizeProductIds(productIds: string[]): string[] {
    const cleaned = productIds.map((id) => id.trim()).filter(Boolean);
    return Array.from(new Set(cleaned));
}

function runLifecycleAction(
    action: ProductLifecycleAction,
    payload: ProductLifecycleRequest,
    signal?: AbortSignal,
): Promise<ProductLifecycleResponse> {
    const requestBody: ProductLifecycleRequest = {
        product_ids: normalizeProductIds(payload.product_ids),
    };

    return adminFetch<ProductLifecycleResponse>(
        `${CATALOG_PRODUCTS_BASE}/${action}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(requestBody),
            signal,
        },
    );
}

export function publishProducts(
    payload: ProductLifecycleRequest,
    signal?: AbortSignal,
): Promise<ProductLifecycleResponse> {
    return runLifecycleAction("publish", payload, signal);
}

export function unpublishProducts(
    payload: ProductLifecycleRequest,
    signal?: AbortSignal,
): Promise<ProductLifecycleResponse> {
    return runLifecycleAction("unpublish", payload, signal);
}

export function archiveProducts(
    payload: ProductLifecycleRequest,
    signal?: AbortSignal,
): Promise<ProductLifecycleResponse> {
    return runLifecycleAction("archive", payload, signal);
}

export function restoreProducts(
    payload: ProductLifecycleRequest,
    signal?: AbortSignal,
): Promise<ProductLifecycleResponse> {
    return runLifecycleAction("restore", payload, signal);
}