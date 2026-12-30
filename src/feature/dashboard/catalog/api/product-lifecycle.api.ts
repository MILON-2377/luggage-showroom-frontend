import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    ProductLifecycleAction,
    ProductLifecycleRequest,
    ProductLifecycleResponse,
} from "../types/product-lifecycle.types";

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
    if (requestBody.product_ids.length < 1 || requestBody.product_ids.length > 100) {
        throw new Error("Select between 1 and 100 unique products for this action.");
    }

    return adminFetch<ProductLifecycleResponse>(
        ADMIN_ENDPOINTS.products.lifecycle(action),
        {
            method: "POST",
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
