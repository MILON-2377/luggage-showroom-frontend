// src/feature/dashboard/visitor/components/breakdowns/DevicesCard.tsx
"use client";

import { useState } from "react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { VISITOR_DEVICE_TYPE_LABELS } from "../../constants/visitor.constants";
import type {
    DeviceType,
    VisitorDevicesResponse,
} from "../../types/visitor.types";
import { SectionSkeleton } from "@/src/feature/common/components/feedback/SectionSkeletion";

type DevicesCardProps = {
    data?: VisitorDevicesResponse;
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    onRetry?: () => void;
};

type DeviceTab = "device_types" | "browsers" | "operating_systems";

const TAB_LABELS: Record<DeviceTab, string> = {
    device_types: "Devices",
    browsers: "Browsers",
    operating_systems: "OS",
};

export function DevicesCard({
    data,
    isLoading = false,
    isError = false,
    error,
    onRetry,
}: DevicesCardProps) {
    const [tab, setTab] = useState<DeviceTab>("device_types");

    if (isLoading) return <SectionSkeleton variant="card" rows={4} />;
    if (isError || !data) {
        return (
            <CatalogErrorState
                error={error}
                fallbackMessage="Unable to load device breakdown."
                onRetry={onRetry}
            />
        );
    }

    const rows = data[tab];
    const totalSessions = Math.max(
        1,
        rows.reduce((acc, row) => acc + row.sessions, 0),
    );

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                    Devices & Environment
                </h2>
                <div className="flex items-center gap-1">
                    {(Object.keys(TAB_LABELS) as DeviceTab[]).map((key) => (
                        <Button
                            key={key}
                            type="button"
                            variant={tab === key ? "outline" : "ghost"}
                            size="sm"
                            onClick={() => setTab(key)}
                            className={
                                tab === key
                                    ? "border-[#e2c387]/60 bg-[#e2c387]/15 text-[#e2c387]"
                                    : undefined
                            }
                        >
                            {TAB_LABELS[key]}
                        </Button>
                    ))}
                </div>
            </div>

            {rows.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No breakdown data for this range.
                </p>
            ) : (
                <ul className="space-y-2.5 text-xs">
                    {rows.map((row) => {
                        const label =
                            tab === "device_types"
                                ? (VISITOR_DEVICE_TYPE_LABELS[
                                      row.name as DeviceType
                                  ] ?? row.name)
                                : row.name || "Unknown";
                        const share = Math.round(
                            (row.sessions / totalSessions) * 100,
                        );

                        return (
                            <li key={`${tab}-${row.name}`} className="space-y-1">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="font-medium text-[var(--foreground)]">
                                        {label}
                                    </span>
                                    <span className="text-[var(--muted-foreground)]">
                                        {share}% ·{" "}
                                        {row.sessions.toLocaleString()} sessions
                                    </span>
                                </div>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]/60">
                                    <div
                                        className="h-full rounded-full bg-sky-400/80"
                                        style={{ width: `${share}%` }}
                                    />
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}