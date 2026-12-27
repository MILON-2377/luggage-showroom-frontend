"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/src/lib/api/client/query-keys";
import type {
    DashboardFinancialParams,
    DashboardPerformanceParams,
    DashboardPeriod,
    DashboardProductPerformanceParams,
    DashboardRecentParams,
    DashboardActivityParams,
} from "../types/dashboard-overview.types";
import * as api from "../api/dashboard-overview.api";

export function useDashboardPerformance(params: DashboardPerformanceParams = {}) {
    return useQuery({
        queryKey: queryKeys.admin.dashboardPerformance(params),
        queryFn: ({ signal }) => api.getDashboardPerformance(params, signal),
        staleTime: 30_000,
    });
}

export function useDashboardAttention(params: DashboardActivityParams = {}) {
    return useQuery({
        queryKey: queryKeys.admin.dashboardAttention(params),
        queryFn: ({ signal }) => api.getDashboardAttention(params, signal),
        staleTime: 30_000,
    });
}

export function useDashboardPipeline(params: DashboardPeriod = {}) {
    return useQuery({
        queryKey: queryKeys.admin.dashboardPipeline(params),
        queryFn: ({ signal }) => api.getDashboardPipeline(params, signal),
        staleTime: 30_000,
    });
}

export function useDashboardRecent(params: DashboardRecentParams = {}) {
    return useQuery({
        queryKey: queryKeys.admin.dashboardRecent(params),
        queryFn: ({ signal }) => api.getDashboardRecent(params, signal),
        staleTime: 30_000,
    });
}

export function useDashboardFinancial(params: DashboardFinancialParams = {}) {
    return useQuery({
        queryKey: queryKeys.admin.dashboardFinancial(params),
        queryFn: ({ signal }) => api.getDashboardFinancial(params, signal),
        staleTime: 30_000,
    });
}

export function useDashboardProductPerformance(params: DashboardProductPerformanceParams = {}) {
    return useQuery({
        queryKey: queryKeys.admin.dashboardProductPerformance(params),
        queryFn: ({ signal }) => api.getDashboardProductPerformance(params, signal),
        staleTime: 30_000,
    });
}

export function useDashboardBusinessActivity(params: DashboardActivityParams = {}) {
    return useQuery({
        queryKey: queryKeys.admin.dashboardBusinessActivity(params),
        queryFn: ({ signal }) => api.getDashboardBusinessActivity(params, signal),
        staleTime: 30_000,
    });
}
