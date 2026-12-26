// src/feature/dashboard/visitor/components/overview/VisitorRealtimeCard.tsx
"use client";

import { Activity, RefreshCw } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import {
    VISITOR_REALTIME_WINDOW_MAX,
    VISITOR_REALTIME_WINDOW_MIN,
} from "../../constants/visitor.constants";
import type { VisitorRealtimeResponse } from "../../types/visitor.types";

type VisitorRealtimeCardProps = {
    data?: VisitorRealtimeResponse;
    windowMinutes: number;
    isLoading?: boolean;
    isError?: boolean;
    isFetching?: boolean;
    error?: unknown;
    onWindowChange: (minutes: number) => void;
    onRefresh?: () => void;
};

const WINDOW_PRESETS = [5, 15, 30, 60] as const;

export function VisitorRealtimeCard({
    data,
    windowMinutes,
    isLoading = false,
    isError = false,
    isFetching = false,
    error,
    onWindowChange,
    onRefresh,
}: VisitorRealtimeCardProps) {
    if (isLoading) {
        return (
            <section className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="h-5 w-40 animate-pulse rounded bg-[var(--border)]/60" />
                <div className="grid grid-cols-2 gap-3">
                    <div className="h-20 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--background)]/40" />
                    <div className="h-20 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--background)]/40" />
                </div>
                <div className="space-y-2">
                    {Array.from({ length: 3 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="h-8 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--background)]/40"
                        />
                    ))}
                </div>
            </section>
        );
    }

    if (isError || !data) {
        return (
            <CatalogErrorState
                error={error}
                fallbackMessage="Unable to load realtime visitor activity."
                onRetry={onRefresh}
            />
        );
    }

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <span className="inline-flex size-2.5 rounded-full bg-emerald-400" />
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Realtime Activity
                    </h2>
                    <span className="text-xs text-[var(--muted-foreground)]">
                        (last {data.window_minutes}m)
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                    {WINDOW_PRESETS.map((mins) => {
                        const active = windowMinutes === mins;
                        return (
                            <Button
                                key={mins}
                                type="button"
                                variant={active ? "outline" : "ghost"}
                                size="sm"
                                disabled={
                                    mins < VISITOR_REALTIME_WINDOW_MIN ||
                                    mins > VISITOR_REALTIME_WINDOW_MAX
                                }
                                onClick={() => onWindowChange(mins)}
                                className={
                                    active
                                        ? "border-[#e2c387]/60 bg-[#e2c387]/15 text-[#e2c387]"
                                        : undefined
                                }
                            >
                                {mins}m
                            </Button>
                        );
                    })}
                    {onRefresh && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={onRefresh}
                            disabled={isFetching}
                            aria-label="Refresh realtime visitors"
                            className="px-2"
                        >
                            <RefreshCw
                                className={`size-4 ${isFetching ? "animate-spin" : ""}`}
                                aria-hidden="true"
                            />
                        </Button>
                    )}
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--background)]/40 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                        <Activity className="size-3.5 text-emerald-400" />
                        <span>Active Visitors</span>
                    </div>
                    <p className="mt-1 text-2xl font-semibold text-[var(--foreground)]">
                        {data.active_visitors.toLocaleString()}
                    </p>
                </div>

                <div className="rounded-lg border border-[var(--border)] bg-[var(--background)]/40 p-3">
                    <span className="text-xs text-[var(--muted-foreground)]">
                        Active Sessions
                    </span>
                    <p className="mt-1 text-2xl font-semibold text-[var(--foreground)]">
                        {data.active_sessions.toLocaleString()}
                    </p>
                </div>
            </div>

            <div className="mt-4">
                <h3 className="mb-2 text-xs font-medium text-[var(--muted-foreground)]">
                    Active Pages
                </h3>
                {data.active_pages.length === 0 ? (
                    <p className="text-xs text-[var(--muted-foreground)]">
                        No active pages in this window.
                    </p>
                ) : (
                    <ul className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
                        {data.active_pages.map((page) => (
                            <li
                                key={page.path}
                                className="flex items-center justify-between gap-3 px-3 py-2 text-xs"
                            >
                                <span className="truncate font-mono text-[var(--foreground)]">
                                    {page.path}
                                </span>
                                <span className="shrink-0 rounded bg-[#e2c387]/15 px-2 py-0.5 font-medium text-[#e2c387]">
                                    {page.active_visitors.toLocaleString()}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}