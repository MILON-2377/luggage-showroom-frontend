// src/feature/dashboard/visitor/components/VisitorAnalyticsView.tsx
"use client";

import { useState } from "react";

import { useVisitorFilters } from "../hooks/useVisitorFilters";
import {
    useVisitorCountriesQuery,
    useVisitorDevicesQuery,
    useVisitorOverviewQuery,
    useVisitorRealtimeQuery,
    useVisitorReferrersQuery,
    useVisitorSessionsQuery,
    useVisitorTimeseriesQuery,
    useVisitorTopPagesQuery,
    useVisitorTopProductsQuery,
} from "../hooks/useVisitors";
import { CountriesCard } from "./breakdowns/CountriesCard";
import { DevicesCard } from "./breakdowns/DevicesCard";
import { ReferrersCard } from "./breakdowns/ReferrersCard";
import { TopPagesCard } from "./breakdowns/TopPagesCard";
import { TopProductsCard } from "./breakdowns/TopProductsCard";
import { VisitorFiltersBar } from "./overview/VisitorFiltersBar";
import { VisitorOverviewKpis } from "./overview/VisitorOverviewKpis";
import { VisitorRealtimeCard } from "./overview/VisitorRealtimeCard";
import { VisitorTimeseriesChart } from "./overview/VisitorTimeseriesChart";
import { VisitorSessionDrawer } from "./sessions/VisitorSessionDrawer";
import { VisitorSessionsTable } from "./sessions/VisitorSessionsTable";

export function VisitorAnalyticsView() {
    const filters = useVisitorFilters();
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>(
        null,
    );

    const hasValidRange = Boolean(
        filters.dateFrom &&
            filters.dateTo &&
            filters.dateFrom <= filters.dateTo,
    );

    const limitParams = {
        ...filters.dateRange,
        limit: filters.topLimit,
    };

    const overviewQuery = useVisitorOverviewQuery(
        filters.dateRange,
        hasValidRange,
    );
    const timeseriesQuery = useVisitorTimeseriesQuery(
        { ...filters.dateRange, interval: filters.interval },
        hasValidRange,
    );
    const topPagesQuery = useVisitorTopPagesQuery(limitParams, hasValidRange);
    const referrersQuery = useVisitorReferrersQuery(limitParams, hasValidRange);
    const countriesQuery = useVisitorCountriesQuery(limitParams, hasValidRange);
    const devicesQuery = useVisitorDevicesQuery(limitParams, hasValidRange);
    const topProductsQuery = useVisitorTopProductsQuery(
        limitParams,
        hasValidRange,
    );
    const realtimeQuery = useVisitorRealtimeQuery(filters.realtimeWindow, true);
    const sessionsQuery = useVisitorSessionsQuery(filters.sessionParams, true);

    return (
        <div className="space-y-5">
            <VisitorFiltersBar
                dateFrom={filters.dateFrom}
                dateTo={filters.dateTo}
                interval={filters.interval}
                isFetching={overviewQuery.isFetching || timeseriesQuery.isFetching}
                onDateFromChange={filters.setDateFrom}
                onDateToChange={filters.setDateTo}
                onIntervalChange={filters.setInterval}
                onApplyPresetDays={filters.applyPresetDays}
            />

            <VisitorOverviewKpis
                data={overviewQuery.data}
                isLoading={overviewQuery.isLoading}
                isError={overviewQuery.isError}
                error={overviewQuery.error}
                onRetry={() => overviewQuery.refetch()}
            />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                <div className="xl:col-span-2">
                    <VisitorTimeseriesChart
                        items={timeseriesQuery.data?.items ?? []}
                        interval={filters.interval}
                        isLoading={timeseriesQuery.isLoading}
                        isError={timeseriesQuery.isError}
                        error={timeseriesQuery.error}
                        onRetry={() => timeseriesQuery.refetch()}
                    />
                </div>
                <VisitorRealtimeCard
                    data={realtimeQuery.data}
                    windowMinutes={filters.realtimeWindow}
                    isLoading={realtimeQuery.isLoading}
                    isError={realtimeQuery.isError}
                    isFetching={realtimeQuery.isFetching}
                    error={realtimeQuery.error}
                    onWindowChange={filters.setRealtimeWindow}
                    onRefresh={() => realtimeQuery.refetch()}
                />
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <TopPagesCard
                    items={topPagesQuery.data?.items ?? []}
                    isLoading={topPagesQuery.isLoading}
                    isError={topPagesQuery.isError}
                    error={topPagesQuery.error}
                    onRetry={() => topPagesQuery.refetch()}
                />
                <TopProductsCard
                    data={topProductsQuery.data}
                    isLoading={topProductsQuery.isLoading}
                    isError={topProductsQuery.isError}
                    error={topProductsQuery.error}
                    onRetry={() => topProductsQuery.refetch()}
                />
                <ReferrersCard
                    data={referrersQuery.data}
                    isLoading={referrersQuery.isLoading}
                    isError={referrersQuery.isError}
                    error={referrersQuery.error}
                    onRetry={() => referrersQuery.refetch()}
                    onSelectReferrer={(host) => filters.setReferrerHost(host)}
                />
                <CountriesCard
                    items={countriesQuery.data?.items ?? []}
                    isLoading={countriesQuery.isLoading}
                    isError={countriesQuery.isError}
                    error={countriesQuery.error}
                    onRetry={() => countriesQuery.refetch()}
                    onSelectCountry={(code) => filters.setCountryCode(code)}
                />
            </div>

            <DevicesCard
                data={devicesQuery.data}
                isLoading={devicesQuery.isLoading}
                isError={devicesQuery.isError}
                error={devicesQuery.error}
                onRetry={() => devicesQuery.refetch()}
            />

            <VisitorSessionsTable
                data={sessionsQuery.data}
                countryCode={filters.countryCode}
                deviceType={filters.deviceType}
                referrerHost={filters.referrerHost}
                selectedSessionId={selectedSessionId}
                isLoading={sessionsQuery.isLoading}
                isError={sessionsQuery.isError}
                error={sessionsQuery.error}
                onCountryChange={filters.setCountryCode}
                onDeviceTypeChange={filters.setDeviceType}
                onReferrerHostChange={filters.setReferrerHost}
                onResetFilters={filters.resetSessionFilters}
                onPageChange={filters.setSessionPage}
                onSelectSession={(id) => setSelectedSessionId(id)}
                onRetry={() => sessionsQuery.refetch()}
            />

            <VisitorSessionDrawer
                sessionId={selectedSessionId}
                onClose={() => setSelectedSessionId(null)}
            />
        </div>
    );
}