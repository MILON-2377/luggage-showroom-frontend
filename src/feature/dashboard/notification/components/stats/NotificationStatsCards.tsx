"use client";

import { useNotificationStats } from "../../hooks/useNotifications";

export function NotificationStatsCards() {
    const { data, isLoading, isError, error } = useNotificationStats();

    if (isLoading) {
        return (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-24 animate-pulse rounded-xl border border-border bg-muted/40"
                    />
                ))}
            </div>
        );
    }

    if (isError || !data) {
        return (
            <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
                {error instanceof Error
                    ? error.message
                    : "Failed to load notification stats."}
            </div>
        );
    }

    const cards = [
        { label: "Total", value: data.total_notifications },
        { label: "Pending", value: data.pending_count },
        { label: "Scheduled", value: data.scheduled_count },
        { label: "Sent", value: data.sent_count },
        { label: "Failed", value: data.failed_count },
        { label: "Cancelled", value: data.cancelled_count },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {cards.map((card) => (
                <article
                    key={card.label}
                    className="rounded-xl border border-border bg-card p-4"
                >
                    <p className="text-xs text-muted-foreground">{card.label}</p>
                    <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">
                        {card.value}
                    </p>
                </article>
            ))}
        </div>
    );
}