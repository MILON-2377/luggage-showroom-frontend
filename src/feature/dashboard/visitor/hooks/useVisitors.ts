"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/src/lib/api/client/query-keys";

import { visitorApi } from "../api/visitor.api";
import { VISITOR_REALTIME_WINDOW_DEFAULT } from "../constants/visitor.constants";
import type {
    VisitorDateRangeParams,
    VisitorLimitParams,
    VisitorSessionsParams,
    VisitorTimeseriesParams,
} from "../types/visitor.types";

const VISITOR_STALE_TIME_MS = 30_000;
const REALTIME_REFETCH_INTERVAL_MS = 30_000;

export function useVisitorOverviewQuery(
    params: VisitorDateRangeParams,
    enabled = true,
) {
    return useQuery({
        queryKey: queryKeys.admin.visitorOverview(params),
        queryFn: () => visitorApi.getOverview(params),
        enabled: enabled && Boolean(params.date_from && params.date_to),
        staleTime: VISITOR_STALE_TIME_MS,
    });
}

export function useVisitorTimeseriesQuery(
    params: VisitorTimeseriesParams,
    enabled = true,
) {
    const keyParams = {
        ...params,
        interval: params.interval ?? "day",
    };

    return useQuery({
        queryKey: queryKeys.admin.visitorTimeseries(keyParams),
        queryFn: () => visitorApi.getTimeseries(keyParams),
        enabled: enabled && Boolean(params.date_from && params.date_to),
        staleTime: VISITOR_STALE_TIME_MS,
    });
}

export function useVisitorTopPagesQuery(
    params: VisitorLimitParams,
    enabled = true,
) {
    return useQuery({
        queryKey: queryKeys.admin.visitorTopPages(params),
        queryFn: () => visitorApi.getTopPages(params),
        enabled: enabled && Boolean(params.date_from && params.date_to),
        staleTime: VISITOR_STALE_TIME_MS,
    });
}

export function useVisitorReferrersQuery(
    params: VisitorLimitParams,
    enabled = true,
) {
    return useQuery({
        queryKey: queryKeys.admin.visitorReferrers(params),
        queryFn: () => visitorApi.getReferrers(params),
        enabled: enabled && Boolean(params.date_from && params.date_to),
        staleTime: VISITOR_STALE_TIME_MS,
    });
}

export function useVisitorCountriesQuery(
    params: VisitorLimitParams,
    enabled = true,
) {
    return useQuery({
        queryKey: queryKeys.admin.visitorCountries(params),
        queryFn: () => visitorApi.getCountries(params),
        enabled: enabled && Boolean(params.date_from && params.date_to),
        staleTime: VISITOR_STALE_TIME_MS,
    });
}

export function useVisitorDevicesQuery(
    params: VisitorLimitParams,
    enabled = true,
) {
    return useQuery({
        queryKey: queryKeys.admin.visitorDevices(params),
        queryFn: () => visitorApi.getDevices(params),
        enabled: enabled && Boolean(params.date_from && params.date_to),
        staleTime: VISITOR_STALE_TIME_MS,
    });
}

export function useVisitorTopProductsQuery(
    params: VisitorLimitParams,
    enabled = true,
) {
    return useQuery({
        queryKey: queryKeys.admin.visitorTopProducts(params),
        queryFn: () => visitorApi.getTopProducts(params),
        enabled: enabled && Boolean(params.date_from && params.date_to),
        staleTime: VISITOR_STALE_TIME_MS,
    });
}

export function useVisitorRealtimeQuery(
    windowMinutes: number = VISITOR_REALTIME_WINDOW_DEFAULT,
    enabled = true,
) {
    return useQuery({
        queryKey: queryKeys.admin.visitorRealtime({
            window_minutes: windowMinutes,
        }),
        queryFn: () => visitorApi.getRealtime(windowMinutes),
        enabled,
        staleTime: 10_000,
        refetchInterval: enabled ? REALTIME_REFETCH_INTERVAL_MS : false,
    });
}

export function useVisitorSessionsQuery(
    params: VisitorSessionsParams = {},
    enabled = true,
) {
    return useQuery({
        queryKey: queryKeys.admin.visitorSessionList(params),
        queryFn: () => visitorApi.listSessions(params),
        enabled,
        staleTime: VISITOR_STALE_TIME_MS,
    });
}

export function useVisitorSessionDetailQuery(
    sessionId: string | null | undefined,
    enabled = true,
) {
    const normalizedId = sessionId?.trim() ?? "";

    return useQuery({
        queryKey: queryKeys.admin.visitorSessionDetail(normalizedId),
        queryFn: () => visitorApi.getSessionById(normalizedId),
        enabled: enabled && Boolean(normalizedId),
        staleTime: VISITOR_STALE_TIME_MS,
    });
}