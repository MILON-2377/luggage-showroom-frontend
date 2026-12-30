"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { getDashboardProducts } from "../api/dashboard-overview.api";
import type { DashboardProductsParams, DashboardProductCard } from "../types/dashboard-overview.types";

export function useDashboardProducts(
    params: DashboardProductsParams = { limit: 4 },
) {
    return useQuery<DashboardProductCard[]>({
        queryKey: queryKeys.admin.dashboardProducts(params),
        queryFn: ({ signal }) => getDashboardProducts(params, signal),
        staleTime: 30_000,
    });
}
