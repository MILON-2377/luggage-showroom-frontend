"use client";

import { useState } from "react";

import {
    useNotificationRecipientStats,
    useNotificationRecipients,
    useRetryFailedNotificationRecipients,
} from "../../hooks/useNotifications";

type NotificationRecipientsPanelProps = {
    notificationId: string;
};

export function NotificationRecipientsPanel({
    notificationId,
}: NotificationRecipientsPanelProps) {
    const [page, setPage] = useState(1);

    const statsQuery = useNotificationRecipientStats(notificationId);
    const recipientsQuery = useNotificationRecipients(notificationId, {
        page,
        page_size: 10,
    });
    const retryMutation = useRetryFailedNotificationRecipients();

    return (
        <div className="space-y-4 border-t border-border pt-4">
            <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold">Recipients</h4>
                <button
                    type="button"
                    disabled={retryMutation.isPending}
                    onClick={() => retryMutation.mutate(notificationId)}
                    className="rounded-md border border-border bg-background px-3 py-1 text-xs font-medium hover:bg-muted disabled:opacity-50"
                >
                    {retryMutation.isPending ? "Retrying..." : "Retry failed"}
                </button>
            </div>

            {statsQuery.data && (
                <div className="grid grid-cols-5 gap-2 text-center text-xs">
                    <div className="rounded border border-border p-2">
                        <div className="text-muted-foreground">Total</div>
                        <div className="font-mono font-semibold">
                            {statsQuery.data.total_recipients}
                        </div>
                    </div>
                    <div className="rounded border border-border p-2">
                        <div className="text-muted-foreground">Pending</div>
                        <div className="font-mono font-semibold">
                            {statsQuery.data.pending_count}
                        </div>
                    </div>
                    <div className="rounded border border-border p-2">
                        <div className="text-muted-foreground">Delivered</div>
                        <div className="font-mono font-semibold">
                            {statsQuery.data.delivered_count}
                        </div>
                    </div>
                    <div className="rounded border border-border p-2">
                        <div className="text-muted-foreground">Failed</div>
                        <div className="font-mono font-semibold">
                            {statsQuery.data.failed_count}
                        </div>
                    </div>
                    <div className="rounded border border-border p-2">
                        <div className="text-muted-foreground">Skipped</div>
                        <div className="font-mono font-semibold">
                            {statsQuery.data.skipped_count}
                        </div>
                    </div>
                </div>
            )}

            {recipientsQuery.isLoading ? (
                <p className="text-xs text-muted-foreground">Loading recipients...</p>
            ) : (
                <ul className="divide-y divide-border rounded-lg border border-border text-xs">
                    {(recipientsQuery.data?.items ?? []).map((recipient) => (
                        <li
                            key={recipient.recipient_id}
                            className="flex items-center justify-between gap-2 px-3 py-2"
                        >
                            <div>
                                <div className="font-medium">{recipient.email}</div>
                                {recipient.failure_reason && (
                                    <div className="text-destructive">
                                        {recipient.failure_reason}
                                    </div>
                                )}
                            </div>
                            <span className="font-mono">{recipient.delivery_status}</span>
                        </li>
                    ))}
                </ul>
            )}

            {recipientsQuery.data && recipientsQuery.data.pagination.total_pages > 1 && (
                <div className="flex justify-end gap-2 text-xs">
                    <button
                        type="button"
                        disabled={!recipientsQuery.data.pagination.has_previous}
                        onClick={() => setPage((p) => p - 1)}
                        className="rounded border border-border px-2 py-1 disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <button
                        type="button"
                        disabled={!recipientsQuery.data.pagination.has_next}
                        onClick={() => setPage((p) => p + 1)}
                        className="rounded border border-border px-2 py-1 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}