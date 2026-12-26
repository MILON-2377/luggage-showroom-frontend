import { adminFetch } from "@/src/lib/api/client/admin-fetch";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import { VISITOR_REALTIME_WINDOW_DEFAULT } from "../constants/visitor.constants";
import type {
    VisitorCountriesResponse,
    VisitorDateRangeParams,
    VisitorDevicesResponse,
    VisitorLimitParams,
    VisitorOverviewResponse,
    VisitorRealtimeResponse,
    VisitorReferrersResponse,
    VisitorSessionDetailResponse,
    VisitorSessionListResponse,
    VisitorSessionsParams,
    VisitorTimeseriesParams,
    VisitorTimeseriesResponse,
    VisitorTopPagesResponse,
    VisitorTopProductsResponse,
} from "../types/visitor.types";

function buildDateRangeQuery(params: VisitorDateRangeParams): string {
    const searchParams = new URLSearchParams({
        date_from: params.date_from,
        date_to: params.date_to,
    });
    return `?${searchParams.toString()}`;
}

function buildLimitQuery(params: VisitorLimitParams): string {
    const searchParams = new URLSearchParams({
        date_from: params.date_from,
        date_to: params.date_to,
    });
    if (params.limit !== undefined) {
        searchParams.set("limit", String(params.limit));
    }
    return `?${searchParams.toString()}`;
}

function buildTimeseriesQuery(params: VisitorTimeseriesParams): string {
    const searchParams = new URLSearchParams({
        date_from: params.date_from,
        date_to: params.date_to,
    });
    if (params.interval) {
        searchParams.set("interval", params.interval);
    }
    return `?${searchParams.toString()}`;
}

function buildSessionsQuery(params: VisitorSessionsParams): string {
    const searchParams = new URLSearchParams();

    if (params.page !== undefined) {
        searchParams.set("page", String(params.page));
    }
    if (params.page_size !== undefined) {
        searchParams.set("page_size", String(params.page_size));
    }
    if (params.date_from) {
        searchParams.set("date_from", params.date_from);
    }
    if (params.date_to) {
        searchParams.set("date_to", params.date_to);
    }
    if (params.country_code && params.country_code.trim()) {
        searchParams.set("country_code", params.country_code.trim().toUpperCase());
    }
    if (params.device_type) {
        searchParams.set("device_type", params.device_type);
    }
    if (params.referrer_host && params.referrer_host.trim()) {
        searchParams.set("referrer_host", params.referrer_host.trim());
    }

    const query = searchParams.toString();
    return query ? `?${query}` : "";
}

export const visitorApi = {
    getOverview(params: VisitorDateRangeParams): Promise<VisitorOverviewResponse> {
        return adminFetch<VisitorOverviewResponse>(
            `${ADMIN_ENDPOINTS.visitors.overview}${buildDateRangeQuery(params)}`,
            { cache: "no-store" },
        );
    },

    getTimeseries(
        params: VisitorTimeseriesParams,
    ): Promise<VisitorTimeseriesResponse> {
        return adminFetch<VisitorTimeseriesResponse>(
            `${ADMIN_ENDPOINTS.visitors.timeseries}${buildTimeseriesQuery(params)}`,
            { cache: "no-store" },
        );
    },

    getTopPages(params: VisitorLimitParams): Promise<VisitorTopPagesResponse> {
        return adminFetch<VisitorTopPagesResponse>(
            `${ADMIN_ENDPOINTS.visitors.topPages}${buildLimitQuery(params)}`,
            { cache: "no-store" },
        );
    },

    getReferrers(params: VisitorLimitParams): Promise<VisitorReferrersResponse> {
        return adminFetch<VisitorReferrersResponse>(
            `${ADMIN_ENDPOINTS.visitors.referrers}${buildLimitQuery(params)}`,
            { cache: "no-store" },
        );
    },

    getCountries(params: VisitorLimitParams): Promise<VisitorCountriesResponse> {
        return adminFetch<VisitorCountriesResponse>(
            `${ADMIN_ENDPOINTS.visitors.countries}${buildLimitQuery(params)}`,
            { cache: "no-store" },
        );
    },

    getDevices(params: VisitorLimitParams): Promise<VisitorDevicesResponse> {
        return adminFetch<VisitorDevicesResponse>(
            `${ADMIN_ENDPOINTS.visitors.devices}${buildLimitQuery(params)}`,
            { cache: "no-store" },
        );
    },

    getTopProducts(
        params: VisitorLimitParams,
    ): Promise<VisitorTopProductsResponse> {
        return adminFetch<VisitorTopProductsResponse>(
            `${ADMIN_ENDPOINTS.visitors.topProducts}${buildLimitQuery(params)}`,
            { cache: "no-store" },
        );
    },

    getRealtime(
        windowMinutes: number = VISITOR_REALTIME_WINDOW_DEFAULT,
    ): Promise<VisitorRealtimeResponse> {
        const searchParams = new URLSearchParams({
            window_minutes: String(windowMinutes),
        });
        return adminFetch<VisitorRealtimeResponse>(
            `${ADMIN_ENDPOINTS.visitors.realtime}?${searchParams.toString()}`,
            { cache: "no-store" },
        );
    },

    listSessions(
        params: VisitorSessionsParams = {},
    ): Promise<VisitorSessionListResponse> {
        return adminFetch<VisitorSessionListResponse>(
            `${ADMIN_ENDPOINTS.visitors.sessions}${buildSessionsQuery(params)}`,
            { cache: "no-store" },
        );
    },

    getSessionById(
        sessionId: string,
    ): Promise<VisitorSessionDetailResponse> {
        return adminFetch<VisitorSessionDetailResponse>(
            ADMIN_ENDPOINTS.visitors.sessionDetail(sessionId),
            { cache: "no-store" },
        );
    },
};