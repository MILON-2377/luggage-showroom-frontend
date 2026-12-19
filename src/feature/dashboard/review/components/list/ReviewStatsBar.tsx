"use client";

import type {
    ReviewStatsResponse,
    ReviewStatus,
} from "../../types/review.types";

type ReviewStatsBarProps = {
    stats: ReviewStatsResponse | undefined;
    isLoading: boolean;
    activeStatus: ReviewStatus | "";
    onSelectStatus: (status: ReviewStatus | "") => void;
};

export function ReviewStatsBar({
    stats,
    isLoading,
    activeStatus,
    onSelectStatus,
}: ReviewStatsBarProps) {
    if (isLoading && !stats) {
        return (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {Array.from({ length: 5 }).map((_, idx) => (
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

    const cards: Array<{
        key: ReviewStatus | "";
        label: string;
        value: number;
    }> = [
        { key: "", label: "Total", value: stats.total_reviews },
        { key: "pending", label: "Pending", value: stats.pending_count },
        { key: "approved", label: "Approved", value: stats.approved_count },
        { key: "rejected", label: "Rejected", value: stats.rejected_count },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {cards.map((card) => {
                const isActive = activeStatus === card.key;
                return (
                    <button
                        key={card.label}
                        type="button"
                        onClick={() =>
                            onSelectStatus(isActive ? "" : card.key)
                        }
                        className={`rounded-xl border p-3 text-left transition-colors ${
                            isActive
                                ? "border-[#e2c387]/50 bg-[#e2c387]/10"
                                : "border-[var(--border)] bg-[var(--surface)] hover:bg-black/15"
                        }`}
                    >
                        <div className="text-[11px] text-[var(--muted-foreground)]">
                            {card.label}
                        </div>
                        <div className="mt-1 text-base font-semibold text-[var(--foreground)]">
                            {card.value}
                        </div>
                    </button>
                );
            })}

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left">
                <div className="text-[11px] text-[var(--muted-foreground)]">
                    Featured
                </div>
                <div className="mt-1 text-base font-semibold text-[var(--foreground)]">
                    {stats.featured_count}
                </div>
            </div>
        </div>
    );
}