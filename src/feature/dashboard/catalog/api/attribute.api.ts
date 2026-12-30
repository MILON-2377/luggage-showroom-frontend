
import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    CreateProductAttributeRequest,
    ListAttributesParams,
    ProductAttributeListResponse,
    ProductAttributeResponse,
    UpdateProductAttributeRequest,
} from "../types/attribute.types";

export type { ListAttributesParams };

function buildAttributesQuery(params?: ListAttributesParams): string {
    if (!params) {
        return "";
    }

    const searchParams = new URLSearchParams();

    const trimmedSearch = params.search?.trim();
    if (trimmedSearch) {
        searchParams.set("search", trimmedSearch.slice(0, 150));
    }

    const trimmedDataType = params.data_type?.trim();
    if (trimmedDataType) {
        searchParams.set("data_type", trimmedDataType);
    }

    if (params.page !== undefined) {
        searchParams.set("page", String(Math.max(1, Math.trunc(params.page))));
    }

    if (params.page_size !== undefined) {
        const clampedSize = Math.min(
            100,
            Math.max(1, Math.trunc(params.page_size)),
        );
        searchParams.set("page_size", String(clampedSize));
    }

    const query = searchParams.toString();
    return query ? `?${query}` : "";
}

export function listAttributes(
    params?: ListAttributesParams,
    signal?: AbortSignal,
): Promise<ProductAttributeListResponse> {
    return adminFetch<ProductAttributeListResponse>(
        `${ADMIN_ENDPOINTS.attributes.list}${buildAttributesQuery(params)}`,
        {
            method: "GET",
            signal,
        },
    );
}

export function getAttributeById(
    attributeId: string,
    signal?: AbortSignal,
): Promise<ProductAttributeResponse> {
    return adminFetch<ProductAttributeResponse>(
        ADMIN_ENDPOINTS.attributes.detail(attributeId),
        {
            method: "GET",
            signal,
        },
    );
}

export function createAttribute(
    payload: CreateProductAttributeRequest,
    signal?: AbortSignal,
): Promise<ProductAttributeResponse> {
    return adminFetch<ProductAttributeResponse>(
        ADMIN_ENDPOINTS.attributes.list,
        {
            method: "POST",
            body: JSON.stringify(payload),
            signal,
        },
    );
}

export function updateAttribute(
    attributeId: string,
    payload: UpdateProductAttributeRequest,
    signal?: AbortSignal,
): Promise<ProductAttributeResponse> {
    return adminFetch<ProductAttributeResponse>(
        ADMIN_ENDPOINTS.attributes.detail(attributeId),
        {
            method: "PATCH",
            body: JSON.stringify(payload),
            signal,
        },
    );
}

export function deleteAttribute(
    attributeId: string,
    signal?: AbortSignal,
): Promise<void> {
    return adminFetch<void>(
        ADMIN_ENDPOINTS.attributes.detail(attributeId),
        {
            method: "DELETE",
            signal,
        },
    );
}
