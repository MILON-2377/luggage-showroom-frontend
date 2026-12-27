import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
    DashboardActivityParams,
    DashboardActivityRow,
    DashboardFinancialParams,
    DashboardPerformanceParams,
    DashboardPeriod,
    DashboardProductPerformanceParams,
    DashboardRecentParams,
    PerformanceResponse,
    AttentionResponse,
    PipelineResponse,
    RecentResponse,
    FinancialResponse,
    ProductPerformanceResponse,
    BusinessActivityResponse,
    DashboardOverviewParams,
    DashboardOverviewResponse,
    DashboardProductCard,
    DashboardProductsParams,
} from "../types/dashboard-overview.types";

function withParams(
    path: string,
    params: object,
): string {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) search.set(key, String(value));
    }
    return search.size ? `${path}?${search}` : path;
}

export function getDashboardOverview(
    params: DashboardOverviewParams = {},
    signal?: AbortSignal,
): Promise<DashboardOverviewResponse> {
    return adminFetch<DashboardOverviewResponse>(
        withParams(ADMIN_ENDPOINTS.dashboard.overview, params),
        { method: "GET", signal },
    );
}

export function getDashboardProducts(
    params: DashboardProductsParams = {},
    signal?: AbortSignal,
): Promise<DashboardProductCard[]> {
    return adminFetch<DashboardProductCard[]>(
        withParams(ADMIN_ENDPOINTS.dashboard.products, params),
        { method: "GET", signal },
    );
}

export function getDashboardActivity(
    params: DashboardActivityParams = {},
    signal?: AbortSignal,
): Promise<DashboardActivityRow[]> {
    return adminFetch<DashboardActivityRow[]>(
        withParams(ADMIN_ENDPOINTS.dashboard.activity, params),
        { method: "GET", signal },
    );
}

export function getDashboardPerformance(
    params: DashboardPerformanceParams = {},
    signal?: AbortSignal,
): Promise<PerformanceResponse> {
    return adminFetch<PerformanceResponse>(
        withParams(ADMIN_ENDPOINTS.dashboard.performance, params),
        { method: "GET", signal },
    );
}

export function getDashboardAttention(
    params: DashboardActivityParams = {},
    signal?: AbortSignal,
): Promise<AttentionResponse> {
    return adminFetch<AttentionResponse>(
        withParams(ADMIN_ENDPOINTS.dashboard.attention, params),
        { method: "GET", signal },
    );
}

export function getDashboardPipeline(
    params: DashboardPeriod = {},
    signal?: AbortSignal,
): Promise<PipelineResponse> {
    return adminFetch<PipelineResponse>(
        withParams(ADMIN_ENDPOINTS.dashboard.pipeline, params),
        { method: "GET", signal },
    );
}

export function getDashboardRecent(
    params: DashboardRecentParams = {},
    signal?: AbortSignal,
): Promise<RecentResponse> {
    return adminFetch<RecentResponse>(
        withParams(ADMIN_ENDPOINTS.dashboard.recent, params),
        { method: "GET", signal },
    );
}

export function getDashboardFinancial(
    params: DashboardFinancialParams = {},
    signal?: AbortSignal,
): Promise<FinancialResponse> {
    return adminFetch<FinancialResponse>(
        withParams(ADMIN_ENDPOINTS.dashboard.financial, params),
        { method: "GET", signal },
    );
}

export function getDashboardProductPerformance(
    params: DashboardProductPerformanceParams = {},
    signal?: AbortSignal,
): Promise<ProductPerformanceResponse> {
    return adminFetch<ProductPerformanceResponse>(
        withParams(ADMIN_ENDPOINTS.dashboard.productPerformance, params),
        { method: "GET", signal },
    );
}

export function getDashboardBusinessActivity(
    params: DashboardActivityParams = {},
    signal?: AbortSignal,
): Promise<BusinessActivityResponse> {
    return adminFetch<BusinessActivityResponse>(
        withParams(ADMIN_ENDPOINTS.dashboard.businessActivity, params),
        { method: "GET", signal },
    );
}
