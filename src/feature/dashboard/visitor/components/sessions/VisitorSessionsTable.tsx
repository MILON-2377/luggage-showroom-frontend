// src/feature/dashboard/visitor/components/sessions/VisitorSessionsTable.tsx
"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import {
    VISITOR_DEVICE_TYPE_LABELS,
    VISITOR_DEVICE_TYPES,
} from "../../constants/visitor.constants";
import type {
    DeviceType,
    VisitorSessionListResponse,
} from "../../types/visitor.types";
import { formatDurationSeconds } from "../../utils/visitor-formatters";
import { SectionSkeleton } from "@/src/feature/common/components/feedback/SectionSkeletion";

type VisitorSessionsTableProps = {
    data?: VisitorSessionListResponse;
    countryCode: string;
    deviceType: DeviceType | "";
    referrerHost: string;
    selectedSessionId: string | null;
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    onCountryChange: (value: string) => void;
    onDeviceTypeChange: (value: DeviceType | "") => void;
    onReferrerHostChange: (value: string) => void;
    onResetFilters: () => void;
    onPageChange: (page: number) => void;
    onSelectSession: (sessionId: string) => void;
    onRetry?: () => void;
};

export function VisitorSessionsTable({
    data,
    countryCode,
    deviceType,
    referrerHost,
    selectedSessionId,
    isLoading = false,
    isError = false,
    error,
    onCountryChange,
    onDeviceTypeChange,
    onReferrerHostChange,
    onResetFilters,
    onPageChange,
    onSelectSession,
    onRetry,
}: VisitorSessionsTableProps) {
    const hasActiveFilters = Boolean(
        countryCode || deviceType || referrerHost,
    );

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Visitor Sessions
                    </h2>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Click a session row to inspect its full navigation trail.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Input
                        value={countryCode}
                        onChange={(e) => onCountryChange(e.target.value)}
                        placeholder="Country (e.g. CN)"
                        maxLength={2}
                        className="h-9 w-36 uppercase"
                    />
                    <select
                        value={deviceType}
                        onChange={(e) =>
                            onDeviceTypeChange(e.target.value as DeviceType | "")
                        }
                        aria-label="Filter by device type"
                        className="h-9 rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 text-xs text-[var(--foreground)]"
                    >
                        <option value="">All devices</option>
                        {VISITOR_DEVICE_TYPES.map((type) => (
                            <option key={type} value={type}>
                                {VISITOR_DEVICE_TYPE_LABELS[type]}
                            </option>
                        ))}
                    </select>
                    <Input
                        value={referrerHost}
                        onChange={(e) => onReferrerHostChange(e.target.value)}
                        placeholder="Referrer host"
                        className="h-9 w-44"
                    />
                    {hasActiveFilters && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={onResetFilters}
                        >
                            <RotateCcw className="mr-1.5 size-3.5" />
                            Reset
                        </Button>
                    )}
                </div>
            </div>

            {isLoading ? (
                <SectionSkeleton variant="card" rows={5} />
            ) : isError || !data ? (
                <CatalogErrorState
                    error={error}
                    fallbackMessage="Unable to load visitor sessions."
                    onRetry={onRetry}
                />
            ) : data.items.length === 0 ? (
                <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-[var(--border)] text-xs text-[var(--muted-foreground)]">
                    No sessions match the current filters.
                </div>
            ) : (
                <>
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                            <thead>
                                <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                                    <th className="py-2 pr-3 font-medium">Entry → Exit</th>
                                    <th className="px-3 py-2 font-medium">Pages</th>
                                    <th className="px-3 py-2 font-medium">Duration</th>
                                    <th className="px-3 py-2 font-medium">Origin</th>
                                    <th className="px-3 py-2 font-medium">Device</th>
                                    <th className="py-2 pl-3 font-medium">Started</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                {data.items.map((row) => {
                                    const isSelected =
                                        selectedSessionId === row.session_id;
                                    return (
                                        <tr
                                            key={row.session_id}
                                            onClick={() =>
                                                onSelectSession(row.session_id)
                                            }
                                            className={`cursor-pointer transition-colors ${
                                                isSelected
                                                    ? "bg-[#e2c387]/10"
                                                    : "hover:bg-[var(--background)]/50"
                                            }`}
                                        >
                                            <td className="max-w-xs py-2.5 pr-3 font-mono text-[var(--foreground)]">
                                                <div className="truncate">
                                                    {row.entry_path}
                                                </div>
                                                <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                                                    → {row.exit_path}
                                                </div>
                                            </td>
                                            <td className="px-3 py-2.5">
                                                {row.page_view_count}
                                            </td>
                                            <td className="px-3 py-2.5">
                                                {formatDurationSeconds(
                                                    row.duration_seconds,
                                                )}
                                            </td>
                                            <td className="px-3 py-2.5">
                                                <div>
                                                    {row.country_code ?? "—"}
                                                </div>
                                                <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                                                    {row.referrer_host ??
                                                        row.utm_source ??
                                                        "Direct"}
                                                </div>
                                            </td>
                                            <td className="px-3 py-2.5">
                                                <div>
                                                    {
                                                        VISITOR_DEVICE_TYPE_LABELS[
                                                            row.device_type
                                                        ]
                                                    }
                                                </div>
                                                <div className="text-[11px] text-[var(--muted-foreground)]">
                                                    {[row.browser, row.os]
                                                        .filter(Boolean)
                                                        .join(" · ") || "—"}
                                                </div>
                                            </td>
                                            <td className="py-2.5 pl-3 text-[var(--muted-foreground)]">
                                                {new Date(
                                                    row.started_at,
                                                ).toLocaleString()}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
                        <span>
                            Page {data.page} of {Math.max(1, data.total_pages)} ·{" "}
                            {data.total_items.toLocaleString()} sessions
                        </span>
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={!data.has_previous}
                                onClick={() => onPageChange(data.page - 1)}
                            >
                                Previous
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={!data.has_next}
                                onClick={() => onPageChange(data.page + 1)}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}