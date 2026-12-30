// src/feature/dashboard/visitor/components/overview/VisitorTimeseriesChart.tsx
"use client";

import { useMemo, useState } from "react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import type {
    StatsInterval,
    VisitorTimeseriesPointResponse,
} from "../../types/visitor.types";

type MetricKey = "unique_visitors" | "sessions" | "page_views";

type VisitorTimeseriesChartProps = {
    items: VisitorTimeseriesPointResponse[];
    interval: StatsInterval;
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    onRetry?: () => void;
};

const METRIC_LABELS: Record<MetricKey, string> = {
    unique_visitors: "Unique Visitors",
    sessions: "Sessions",
    page_views: "Page Views",
};

const SVG_WIDTH = 960;
const SVG_HEIGHT = 260;
const PAD_LEFT = 48;
const PAD_RIGHT = 20;
const PAD_TOP = 18;
const PAD_BOTTOM = 34;

function formatBucketLabel(iso: string, interval: StatsInterval): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;

    if (interval === "hour") {
        return date.toLocaleTimeString([], {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    }

    return date.toLocaleDateString([], {
        month: "short",
        day: "numeric",
    });
}

export function VisitorTimeseriesChart({
    items,
    interval,
    isLoading = false,
    isError = false,
    error,
    onRetry,
}: VisitorTimeseriesChartProps) {
    const [metric, setMetric] = useState<MetricKey>("unique_visitors");
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const chartData = useMemo(() => {
        const plotW = SVG_WIDTH - PAD_LEFT - PAD_RIGHT;
        const plotH = SVG_HEIGHT - PAD_TOP - PAD_BOTTOM;
        const values = items.map((pt) => pt[metric]);
        const maxVal = Math.max(1, ...values);

        const points = items.map((pt, idx) => {
            const x =
                items.length === 1
                    ? PAD_LEFT + plotW / 2
                    : PAD_LEFT + (idx / (items.length - 1)) * plotW;
            const y = PAD_TOP + plotH - (pt[metric] / maxVal) * plotH;
            return { x, y, value: pt[metric], point: pt };
        });

        const linePath = points
            .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
            .join(" ");

        const areaPath =
            points.length > 0
                ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(PAD_TOP + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(PAD_TOP + plotH).toFixed(1)} Z`
                : "";

        const ticks = [0, 0.5, 1].map((ratio) => ({
            ratio,
            value: Math.round(maxVal * ratio),
            y: PAD_TOP + plotH - ratio * plotH,
        }));

        return { points, linePath, areaPath, ticks, maxVal };
    }, [items, metric]);
    if (isLoading) {
        return (
            <section className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between gap-3">
                    <div className="space-y-1.5">
                        <div className="h-4 w-36 animate-pulse rounded bg-[var(--border)]/60" />
                        <div className="h-3 w-48 animate-pulse rounded bg-[var(--border)]/60" />
                    </div>
                    <div className="h-8 w-56 animate-pulse rounded bg-[var(--border)]/60" />
                </div>
                <div className="h-60 w-full animate-pulse rounded-lg border border-[var(--border)] bg-[var(--background)]/40" />
            </section>
        );
    }

    if (isError) {
        return (
            <CatalogErrorState
                error={error}
                fallbackMessage="Unable to load visitor timeseries."
                onRetry={onRetry}
            />
        );
    }

    const activePoint =
        hoveredIndex !== null ? chartData.points[hoveredIndex] : null;
    const totalForMetric = items.reduce((acc, pt) => acc + pt[metric], 0);

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Visitor Traffic Trend
                    </h2>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        {activePoint
                            ? `${formatBucketLabel(activePoint.point.bucket_start, interval)}: ${activePoint.value.toLocaleString()} ${METRIC_LABELS[metric].toLowerCase()}`
                            : `Total ${METRIC_LABELS[metric].toLowerCase()}: ${totalForMetric.toLocaleString()}`}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                    {(Object.keys(METRIC_LABELS) as MetricKey[]).map((key) => {
                        const active = metric === key;
                        return (
                            <Button
                                key={key}
                                type="button"
                                variant={active ? "outline" : "ghost"}
                                size="sm"
                                onClick={() => {
                                    setMetric(key);
                                    setHoveredIndex(null);
                                }}
                                className={
                                    active
                                        ? "border-[#e2c387]/60 bg-[#e2c387]/15 text-[#e2c387]"
                                        : undefined
                                }
                            >
                                {METRIC_LABELS[key]}
                            </Button>
                        );
                    })}
                </div>
            </div>

            {items.length === 0 ? (
                <div className="flex h-52 items-center justify-center rounded-lg border border-dashed border-[var(--border)] text-xs text-[var(--muted-foreground)]">
                    No timeseries data for this range.
                </div>
            ) : (
                <div className="w-full overflow-x-auto">
                    <svg
                        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                        className="h-60 w-full min-w-[540px]"
                        role="img"
                        aria-label={`${METRIC_LABELS[metric]} timeseries graph`}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <defs>
                            <linearGradient
                                id="visitorAreaGrad"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#e2c387"
                                    stopOpacity="0.28"
                                />
                                <stop
                                    offset="100%"
                                    stopColor="#e2c387"
                                    stopOpacity="0.0"
                                />
                            </linearGradient>
                        </defs>

                        {chartData.ticks.map((tick) => (
                            <g key={tick.ratio}>
                                <line
                                    x1={PAD_LEFT}
                                    x2={SVG_WIDTH - PAD_RIGHT}
                                    y1={tick.y}
                                    y2={tick.y}
                                    stroke="currentColor"
                                    strokeOpacity="0.12"
                                    strokeDasharray="4 4"
                                />
                                <text
                                    x={PAD_LEFT - 8}
                                    y={tick.y + 4}
                                    textAnchor="end"
                                    className="fill-[var(--muted-foreground)] text-[11px]"
                                >
                                    {tick.value.toLocaleString()}
                                </text>
                            </g>
                        ))}

                        {chartData.areaPath && (
                            <path
                                d={chartData.areaPath}
                                fill="url(#visitorAreaGrad)"
                            />
                        )}

                        {chartData.linePath && (
                            <path
                                d={chartData.linePath}
                                fill="none"
                                stroke="#e2c387"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        )}

                        {chartData.points.map((p, idx) => {
                            const isHovered = hoveredIndex === idx;
                            const showLabel =
                                idx === 0 ||
                                idx === chartData.points.length - 1 ||
                                idx %
                                Math.max(
                                    1,
                                    Math.ceil(chartData.points.length / 6),
                                ) ===
                                0;

                            return (
                                <g
                                    key={p.point.bucket_start}
                                    onMouseEnter={() => setHoveredIndex(idx)}
                                >
                                    <circle
                                        cx={p.x}
                                        cy={p.y}
                                        r={isHovered ? 5 : 3}
                                        fill="#e2c387"
                                        className="cursor-pointer transition-all"
                                    />
                                    <rect
                                        x={p.x - 14}
                                        y={PAD_TOP}
                                        width={28}
                                        height={SVG_HEIGHT - PAD_TOP - PAD_BOTTOM}
                                        fill="transparent"
                                        className="cursor-pointer"
                                    />
                                    {showLabel && (
                                        <text
                                            x={p.x}
                                            y={SVG_HEIGHT - 10}
                                            textAnchor="middle"
                                            className="fill-[var(--muted-foreground)] text-[11px]"
                                        >
                                            {formatBucketLabel(
                                                p.point.bucket_start,
                                                interval,
                                            )}
                                        </text>
                                    )}
                                </g>
                            );
                        })}
                    </svg>
                </div>
            )}
        </section>
    );
}