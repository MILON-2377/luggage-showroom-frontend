"use client";

import {
    QUOTATION_STATUS_LABELS,
    QUOTATION_STATUSES,
} from "../../constants/quotation.constants";
import type {
    QuotationStatsResponse,
    QuotationStatus,
} from "../../types/quotation.types";

type QuotationSummaryBarProps = {
    stats: QuotationStatsResponse | undefined;
    isLoading: boolean;
    activeStatus: QuotationStatus | "";
    onSelectStatus: (status: QuotationStatus | "") => void;
};

export function QuotationSummaryBar({
    stats,
    isLoading,
    activeStatus,
    onSelectStatus,
}: QuotationSummaryBarProps) {
    if (isLoading && !stats) {
        return (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                {Array.from({ length: 8 }).map((_, idx) => (
                    <div
                        key={idx}
                        className="h-16 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)]"
                    />
                ))}
            </div>
        );
    }

    if (!stats) {
        return null;
    }

    const countsByStatus: Record<QuotationStatus, number> = {
        draft: stats.draft_count,
        sent: stats.sent_count,
        accepted: stats.accepted_count,
        rejected: stats.rejected_count,
        expired: stats.expired_count,
        cancelled: stats.cancelled_count,
    };

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            <button
                type="button"
                onClick={() => onSelectStatus("")}
                className={`rounded-xl border p-3 text-left transition-colors ${activeStatus === ""
                        ? "border-[#e2c387]/50 bg-[#e2c387]/10"
                        : "border-[var(--border)] bg-[var(--surface)] hover:bg-black/15"
                    }`}
            >
                <div className="text-[11px] text-[var(--muted-foreground)]">
                    Total
                </div>
                <div className="mt-1 text-base font-semibold text-[var(--foreground)]">
                    {stats.total_quotations}
                </div>
            </button>

            {QUOTATION_STATUSES.map((status) => {
                const isActive = activeStatus === status;
                return (
                    <button
                        key={status}
                        type="button"
                        onClick={() => onSelectStatus(isActive ? "" : status)}
                        className={`rounded-xl border p-3 text-left transition-colors ${isActive
                                ? "border-[#e2c387]/50 bg-[#e2c387]/10"
                                : "border-[var(--border)] bg-[var(--surface)] hover:bg-black/15"
                            }`}
                    >
                        <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                            {QUOTATION_STATUS_LABELS[status]}
                        </div>
                        <div className="mt-1 text-base font-semibold text-[var(--foreground)]">
                            {countsByStatus[status]}
                        </div>
                    </button>
                );
            })}

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left">
                <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                    Expiring &lt;= 7d
                </div>
                <div className="mt-1 text-base font-semibold text-[#e2c387]">
                    {stats.expiring_within_7_days}
                </div>
            </div>
        </div>
    );
}