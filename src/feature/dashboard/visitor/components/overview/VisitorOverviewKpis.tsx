// src/feature/dashboard/visitor/components/overview/VisitorOverviewKpis.tsx
"use client";

import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import type { VisitorOverviewResponse } from "../../types/visitor.types";
import {
    calculateDeltaPercent,
    formatDurationSeconds,
    formatPercent,
} from "../../utils/visitor-formatters";

type VisitorOverviewKpisProps = {
    data?: VisitorOverviewResponse;
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    onRetry?: () => void;
};

type KpiItem = {
    label: string;
    currentValue: number;
    previousValue: number;
    formattedValue: string;
    invertDelta?: boolean;
};

function DeltaBadge({
    delta,
    invert = false,
}: {
    delta: number | null;
    invert?: boolean;
}) {
    if (delta === null) {
        return (
            <span className="text-[11px] text-emerald-400">New</span>
        );
    }

    const rounded = Number(delta.toFixed(1));
    if (rounded === 0) {
        return (
            <span className="text-[11px] text-[var(--muted-foreground)]">
                0.0%
            </span>
        );
    }

    const isPositive = rounded > 0;
    const isGood = invert ? !isPositive : isPositive;
    const colorClass = isGood ? "text-emerald-400" : "text-red-400";
    const sign = isPositive ? "+" : "";

    return (
        <span className={`text-[11px] font-medium ${colorClass}`}>
            {sign}
            {rounded.toFixed(1)}%
        </span>
    );
}

export function VisitorOverviewKpis({
    data,
    isLoading = false,
    isError = false,
    error,
    onRetry,
}: VisitorOverviewKpisProps) {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, idx) => (
                    <div
                        key={idx}
                        className="h-24 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                    />
                ))}
            </div>
        );
    }
    if (isError || !data) {
        return (
            <CatalogErrorState
                error={error}
                fallbackMessage="Unable to load visitor overview metrics."
                onRetry={onRetry}
            />
        );
    }

    const { current, previous } = data;

    const items: KpiItem[] = [
        {
            label: "Unique Visitors",
            currentValue: current.unique_visitors,
            previousValue: previous.unique_visitors,
            formattedValue: current.unique_visitors.toLocaleString(),
        },
        {
            label: "Sessions",
            currentValue: current.sessions,
            previousValue: previous.sessions,
            formattedValue: current.sessions.toLocaleString(),
        },
        {
            label: "Page Views",
            currentValue: current.page_views,
            previousValue: previous.page_views,
            formattedValue: current.page_views.toLocaleString(),
        },
        {
            label: "New / Returning",
            currentValue: current.new_visitors,
            previousValue: previous.new_visitors,
            formattedValue: `${current.new_visitors.toLocaleString()} / ${current.returning_visitors.toLocaleString()}`,
        },
        {
            label: "Bounce Rate",
            currentValue: current.bounce_rate,
            previousValue: previous.bounce_rate,
            formattedValue: formatPercent(current.bounce_rate),
            invertDelta: true,
        },
        {
            label: "Pages / Session",
            currentValue: current.avg_pages_per_session,
            previousValue: previous.avg_pages_per_session,
            formattedValue: current.avg_pages_per_session.toFixed(2),
        },
        {
            label: "Avg. Duration",
            currentValue: current.avg_session_duration_seconds,
            previousValue: previous.avg_session_duration_seconds,
            formattedValue: formatDurationSeconds(
                current.avg_session_duration_seconds,
            ),
        },
        {
            label: "Bounced Sessions",
            currentValue: current.bounced_sessions,
            previousValue: previous.bounced_sessions,
            formattedValue: current.bounced_sessions.toLocaleString(),
            invertDelta: true,
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => {
                const delta = calculateDeltaPercent(
                    item.currentValue,
                    item.previousValue,
                );

                return (
                    <div
                        key={item.label}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs text-[var(--muted-foreground)]">
                                {item.label}
                            </span>
                            <DeltaBadge delta={delta} invert={item.invertDelta} />
                        </div>
                        <p className="mt-2 text-xl font-semibold text-[var(--foreground)]">
                            {item.formattedValue}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}