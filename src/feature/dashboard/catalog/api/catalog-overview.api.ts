import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type { CatalogOverviewResponse } from "../types/catalog-overview.types";

export function getCatalogOverview(
    signal?: AbortSignal,
): Promise<CatalogOverviewResponse> {
    return adminFetch<CatalogOverviewResponse>(
        ADMIN_ENDPOINTS.overview.summary,
        {
            method: "GET",
            signal,
        },
    );
}