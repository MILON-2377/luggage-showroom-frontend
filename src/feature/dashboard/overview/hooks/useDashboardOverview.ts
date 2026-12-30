"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { getDashboardOverview } from "../api/dashboard-overview.api";
import type { DashboardOverviewParams, DashboardOverviewResponse } from "../types/dashboard-overview.types";

export function useDashboardOverview(
    params: DashboardOverviewParams = { product_limit: 4, activity_limit: 10 },
) {
    return useQuery<DashboardOverviewResponse>({
        queryKey: queryKeys.admin.dashboardOverview(params),
        queryFn: ({ signal }) => getDashboardOverview(params, signal),
        staleTime: 30_000,
    });
}
