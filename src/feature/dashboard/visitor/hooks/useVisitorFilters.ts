// src/feature/dashboard/visitor/hooks/useVisitorFilters.ts
"use client";

import { useMemo, useState } from "react";

import {
    VISITOR_REALTIME_WINDOW_DEFAULT,
    VISITOR_REALTIME_WINDOW_MAX,
    VISITOR_REALTIME_WINDOW_MIN,
    VISITOR_SESSIONS_PAGE_SIZE_DEFAULT,
    VISITOR_TOP_LIMIT_DEFAULT,
} from "../constants/visitor.constants";
import type {
    DeviceType,
    StatsInterval,
    VisitorDateRangeParams,
    VisitorSessionsParams,
} from "../types/visitor.types";
import { getDefaultDateRange } from "../utils/visitor-formatters";

export function useVisitorFilters() {
    const initialRange = useMemo(() => getDefaultDateRange(14), []);

    const [dateFrom, setDateFrom] = useState<string>(initialRange.date_from);
    const [dateTo, setDateTo] = useState<string>(initialRange.date_to);
    const [interval, setInterval] = useState<StatsInterval>("day");
    const [topLimit, setTopLimit] = useState<number>(VISITOR_TOP_LIMIT_DEFAULT);
    const [realtimeWindow, setRealtimeWindow] = useState<number>(
        VISITOR_REALTIME_WINDOW_DEFAULT,
    );

    const [sessionPage, setSessionPage] = useState<number>(1);
    const [sessionPageSize] = useState<number>(
        VISITOR_SESSIONS_PAGE_SIZE_DEFAULT,
    );
    const [countryCode, setCountryCode] = useState<string>("");
    const [deviceType, setDeviceType] = useState<DeviceType | "">("");
    const [referrerHost, setReferrerHost] = useState<string>("");

    const dateRange: VisitorDateRangeParams = useMemo(
        () => ({
            date_from: dateFrom,
            date_to: dateTo,
        }),
        [dateFrom, dateTo],
    );

    const sessionParams: VisitorSessionsParams = useMemo(
        () => ({
            page: sessionPage,
            page_size: sessionPageSize,
            date_from: dateFrom || null,
            date_to: dateTo || null,
            country_code: countryCode.trim() || null,
            device_type: deviceType || null,
            referrer_host: referrerHost.trim() || null,
        }),
        [
            sessionPage,
            sessionPageSize,
            dateFrom,
            dateTo,
            countryCode,
            deviceType,
            referrerHost,
        ],
    );

    function applyPresetDays(daysBack: number) {
        const next = getDefaultDateRange(daysBack);
        setDateFrom(next.date_from);
        setDateTo(next.date_to);
        setSessionPage(1);
    }

    function setDateFromSafe(value: string) {
        setDateFrom(value);
        setSessionPage(1);
    }

    function setDateToSafe(value: string) {
        setDateTo(value);
        setSessionPage(1);
    }

    function setIntervalSafe(value: StatsInterval) {
        setInterval(value);
    }

    function setRealtimeWindowSafe(value: number) {
        const clamped = Math.max(
            VISITOR_REALTIME_WINDOW_MIN,
            Math.min(VISITOR_REALTIME_WINDOW_MAX, Math.trunc(value) || 5),
        );
        setRealtimeWindow(clamped);
    }

    function setCountryCodeSafe(value: string) {
        setCountryCode(value.toUpperCase().slice(0, 2));
        setSessionPage(1);
    }

    function setDeviceTypeSafe(value: DeviceType | "") {
        setDeviceType(value);
        setSessionPage(1);
    }

    function setReferrerHostSafe(value: string) {
        setReferrerHost(value);
        setSessionPage(1);
    }

    function resetSessionFilters() {
        setCountryCode("");
        setDeviceType("");
        setReferrerHost("");
        setSessionPage(1);
    }

    return {
        dateFrom,
        dateTo,
        dateRange,
        interval,
        topLimit,
        realtimeWindow,
        sessionPage,
        sessionPageSize,
        sessionParams,
        countryCode,
        deviceType,
        referrerHost,
        applyPresetDays,
        setDateFrom: setDateFromSafe,
        setDateTo: setDateToSafe,
        setInterval: setIntervalSafe,
        setTopLimit,
        setRealtimeWindow: setRealtimeWindowSafe,
        setSessionPage,
        setCountryCode: setCountryCodeSafe,
        setDeviceType: setDeviceTypeSafe,
        setReferrerHost: setReferrerHostSafe,
        resetSessionFilters,
    };
}