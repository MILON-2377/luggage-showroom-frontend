"use client";

import { useEmailOutboxStats } from "../../hooks/useNotifications";

export function EmailOutboxStatsCards() {
    const { data, isLoading, isError, error } = useEmailOutboxStats();

    if (isLoading) {
        return (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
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
                    : "Failed to load email outbox stats."}
            </div>
        );
    }

    const cards = [
        { label: "Pending", value: data.pending_count },
        { label: "Processing", value: data.processing_count },
        { label: "Sent", value: data.sent_count },
        { label: "Failed", value: data.failed_count },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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