"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { getDashboardActivity } from "../api/dashboard-overview.api";
import type { DashboardActivityParams, DashboardActivityRow } from "../types/dashboard-overview.types";

export function useDashboardActivity(
    params: DashboardActivityParams = { limit: 10 },
) {
    return useQuery<DashboardActivityRow[]>({
        queryKey: queryKeys.admin.dashboardActivity(params),
        queryFn: ({ signal }) => getDashboardActivity(params, signal),
        staleTime: 30_000,
    });
}
