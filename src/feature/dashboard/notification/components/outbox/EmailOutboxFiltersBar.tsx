"use client";

import type { EmailOutboxStatus } from "../../types/notification.types";

const OUTBOX_STATUSES: EmailOutboxStatus[] = [
    "pending",
    "processing",
    "sent",
    "failed",
];

type EmailOutboxFiltersBarProps = {
    status: EmailOutboxStatus | "";
    provider: string;
    onStatusChange: (value: EmailOutboxStatus | "") => void;
    onProviderChange: (value: string) => void;
    onReset: () => void;
};

export function EmailOutboxFiltersBar({
    status,
    provider,
    onStatusChange,
    onProviderChange,
    onReset,
}: EmailOutboxFiltersBarProps) {
    return (
        <div className="flex flex-wrap items-center gap-3">
            <select
                value={status}
                onChange={(e) => onStatusChange(e.target.value as EmailOutboxStatus | "")}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            >
                <option value="">All statuses</option>
                {OUTBOX_STATUSES.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <input
                value={provider}
                onChange={(e) => onProviderChange(e.target.value)}
                placeholder="Provider..."
                className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            />

            <button
                type="button"
                onClick={onReset}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted"
            >
                Reset
            </button>
        </div>
    );
}