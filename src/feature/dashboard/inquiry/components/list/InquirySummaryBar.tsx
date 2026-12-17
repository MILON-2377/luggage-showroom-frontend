"use client";

import {
    INQUIRY_STATUSES,
    INQUIRY_STATUS_LABELS,
} from "../../constants/inquiry.constants";
import type {
    InquiryStatus,
    InquirySummaryResponse,
} from "../../types/inquiry.types";

type InquirySummaryBarProps = {
    summary: InquirySummaryResponse | undefined;
    isLoading: boolean;
    activeStatus: InquiryStatus | "";
    onSelectStatus: (status: InquiryStatus | "") => void;
};

export function InquirySummaryBar({
    summary,
    isLoading,
    activeStatus,
    onSelectStatus,
}: InquirySummaryBarProps) {
    if (isLoading && !summary) {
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

    if (!summary) {
        return null;
    }

    const countsByStatus = new Map<InquiryStatus, number>(
        summary.status_counts.map((entry) => [entry.status, entry.count]),
    );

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
                    {summary.total}
                </div>
            </button>

            {INQUIRY_STATUSES.map((status) => {
                const isActive = activeStatus === status;
                const count = countsByStatus.get(status) ?? 0;

                return (
                    <button
                        key={status}
                        type="button"
                        onClick={() =>
                            onSelectStatus(isActive ? "" : status)
                        }
                        className={`rounded-xl border p-3 text-left transition-colors ${isActive
                                ? "border-[#e2c387]/50 bg-[#e2c387]/10"
                                : "border-[var(--border)] bg-[var(--surface)] hover:bg-black/15"
                            }`}
                    >
                        <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                            {INQUIRY_STATUS_LABELS[status]}
                        </div>
                        <div className="mt-1 text-base font-semibold text-[var(--foreground)]">
                            {count}
                        </div>
                    </button>
                );
            })}
        </div>
    );
}