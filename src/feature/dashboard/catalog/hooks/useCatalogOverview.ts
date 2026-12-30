"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { getCatalogOverview } from "../api/catalog-overview.api";
import type { CatalogOverviewResponse } from "../types/catalog-overview.types";

export function useCatalogOverview() {
    return useQuery<CatalogOverviewResponse>({
        queryKey: queryKeys.admin.catalogOverview(),
        queryFn: ({ signal }) => getCatalogOverview(signal),
        staleTime: 30_000,
    });
}