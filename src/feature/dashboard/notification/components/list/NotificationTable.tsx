"use client";

import type {
    AdminNotificationItemResponse,
    NotificationPaginationMetadata,
} from "../../types/notification.types";

type NotificationTableProps = {
    items: AdminNotificationItemResponse[];
    pagination: NotificationPaginationMetadata;
    selectedId: string | null;
    onSelect: (notificationId: string) => void;
    onPageChange: (page: number) => void;
};

export function NotificationTable({
    items,
    pagination,
    selectedId,
    onSelect,
    onPageChange,
}: NotificationTableProps) {
    return (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                    <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
                        <tr>
                            <th className="px-4 py-2.5">Title</th>
                            <th className="px-4 py-2.5">Type</th>
                            <th className="px-4 py-2.5">Channel</th>
                            <th className="px-4 py-2.5">Priority</th>
                            <th className="px-4 py-2.5">Status</th>
                            <th className="px-4 py-2.5 text-right">Created</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {items.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-4 py-8 text-center text-muted-foreground"
                                >
                                    No notifications found.
                                </td>
                            </tr>
                        ) : (
                            items.map((item) => (
                                <tr
                                    key={item.notification_id}
                                    onClick={() => onSelect(item.notification_id)}
                                    className={`cursor-pointer hover:bg-muted/40 ${
                                        selectedId === item.notification_id ? "bg-muted/60" : ""
                                    }`}
                                >
                                    <td className="px-4 py-2.5 font-medium">{item.title}</td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {item.notification_type}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {item.channel}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {item.priority}
                                    </td>
                                    <td className="px-4 py-2.5 font-mono text-xs">
                                        {item.status}
                                    </td>
                                    <td className="px-4 py-2.5 text-right font-mono text-xs text-muted-foreground">
                                        {new Date(item.created_at).toLocaleString()}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
                <span>
                    Page {pagination.page} of {Math.max(1, pagination.total_pages)} (
                    {pagination.total_items} total)
                </span>
                <div className="flex gap-2">
                    <button
                        type="button"
                        disabled={!pagination.has_previous}
                        onClick={() => onPageChange(pagination.page - 1)}
                        className="rounded border border-border px-2.5 py-1 disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <button
                        type="button"
                        disabled={!pagination.has_next}
                        onClick={() => onPageChange(pagination.page + 1)}
                        className="rounded border border-border px-2.5 py-1 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}