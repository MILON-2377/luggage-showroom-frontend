// src/feature/dashboard/visitor/components/overview/VisitorFiltersBar.tsx
"use client";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

import {
    VISITOR_STATS_INTERVAL_LABELS,
    VISITOR_STATS_INTERVALS,
} from "../../constants/visitor.constants";
import type { StatsInterval } from "../../types/visitor.types";

type VisitorFiltersBarProps = {
    dateFrom: string;
    dateTo: string;
    interval: StatsInterval;
    isFetching?: boolean;
    onDateFromChange: (value: string) => void;
    onDateToChange: (value: string) => void;
    onIntervalChange: (value: StatsInterval) => void;
    onApplyPresetDays: (days: number) => void;
};

const PRESET_DAYS = [7, 14, 30] as const;

export function VisitorFiltersBar({
    dateFrom,
    dateTo,
    interval,
    isFetching = false,
    onDateFromChange,
    onDateToChange,
    onIntervalChange,
    onApplyPresetDays,
}: VisitorFiltersBarProps) {
    const isInvalidRange = Boolean(dateFrom && dateTo && dateFrom > dateTo);

    return (
        <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-end gap-3">
                <label className="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">
                    <span>From</span>
                    <Input
                        type="date"
                        value={dateFrom}
                        max={dateTo || undefined}
                        onChange={(e) => onDateFromChange(e.target.value)}
                        className="h-9 w-40"
                    />
                </label>

                <label className="flex flex-col gap-1 text-xs text-[var(--muted-foreground)]">
                    <span>To</span>
                    <Input
                        type="date"
                        value={dateTo}
                        min={dateFrom || undefined}
                        onChange={(e) => onDateToChange(e.target.value)}
                        className="h-9 w-40"
                    />
                </label>

                <div className="flex items-center gap-1.5">
                    {PRESET_DAYS.map((days) => (
                        <Button
                            key={days}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => onApplyPresetDays(days)}
                        >
                            {days}d
                        </Button>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {VISITOR_STATS_INTERVALS.map((item) => {
                    const active = interval === item;
                    return (
                        <Button
                            key={item}
                            type="button"
                            variant={active ? "outline" : "ghost"}
                            size="sm"
                            disabled={isFetching}
                            onClick={() => onIntervalChange(item)}
                            className={
                                active
                                    ? "border-[#e2c387]/60 bg-[#e2c387]/15 text-[#e2c387]"
                                    : undefined
                            }
                        >
                            {VISITOR_STATS_INTERVAL_LABELS[item]}
                        </Button>
                    );
                })}
            </div>

            {isInvalidRange && (
                <p className="w-full text-xs text-red-400">
                    Start date cannot be after end date.
                </p>
            )}
        </div>
    );
}