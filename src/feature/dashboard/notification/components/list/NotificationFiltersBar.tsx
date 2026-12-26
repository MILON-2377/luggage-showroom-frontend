"use client";

import type {
    NotificationChannel,
    NotificationPriority,
    NotificationStatus,
    NotificationType,
} from "../../types/notification.types";

type NotificationFiltersBarProps = {
    search: string;
    status: NotificationStatus | "";
    notificationType: NotificationType | "";
    channel: NotificationChannel | "";
    priority: NotificationPriority | "";
    onSearchChange: (value: string) => void;
    onStatusChange: (value: NotificationStatus | "") => void;
    onTypeChange: (value: NotificationType | "") => void;
    onChannelChange: (value: NotificationChannel | "") => void;
    onPriorityChange: (value: NotificationPriority | "") => void;
    onReset: () => void;
};

const STATUS_OPTIONS: NotificationStatus[] = [
    "pending",
    "scheduled",
    "sent",
    "failed",
    "cancelled",
];

const TYPE_OPTIONS: NotificationType[] = [
    "inquiry_received",
    "inquiry_assigned",
    "quotation_sent",
    "quotation_accepted",
    "quotation_expiring",
    "payment_received",
    "payment_failed",
    "refund_processed",
    "security_alert",
    "system",
];

const CHANNEL_OPTIONS: NotificationChannel[] = [
    "in_app",
    "email",
    "sms",
    "webhook",
];

const PRIORITY_OPTIONS: NotificationPriority[] = [
    "low",
    "normal",
    "high",
    "urgent",
];

export function NotificationFiltersBar({
    search,
    status,
    notificationType,
    channel,
    priority,
    onSearchChange,
    onStatusChange,
    onTypeChange,
    onChannelChange,
    onPriorityChange,
    onReset,
}: NotificationFiltersBarProps) {
    return (
        <div className="flex flex-wrap items-center gap-3">
            <input
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search title or message..."
                className="min-w-56 rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            />

            <select
                value={status}
                onChange={(e) => onStatusChange(e.target.value as NotificationStatus | "")}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            >
                <option value="">All statuses</option>
                {STATUS_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <select
                value={notificationType}
                onChange={(e) =>
                    onTypeChange(e.target.value as NotificationType | "")
                }
                className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            >
                <option value="">All types</option>
                {TYPE_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <select
                value={channel}
                onChange={(e) => onChannelChange(e.target.value as NotificationChannel | "")}
                className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            >
                <option value="">All channels</option>
                {CHANNEL_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

            <select
                value={priority}
                onChange={(e) =>
                    onPriorityChange(e.target.value as NotificationPriority | "")
                }
                className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            >
                <option value="">All priorities</option>
                {PRIORITY_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>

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