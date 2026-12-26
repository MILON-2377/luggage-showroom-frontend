"use client";

import { useEffect, useState } from "react";

import {
    useNotificationDetail,
    useUpdateNotification,
} from "../../hooks/useNotifications";
import type { NotificationPriority } from "../../types/notification.types";
import { NotificationRecipientsPanel } from "./NotificationRecipientsPanel";

type NotificationDetailDrawerProps = {
    notificationId: string | null;
    onClose: () => void;
};

export function NotificationDetailDrawer({
    notificationId,
    onClose,
}: NotificationDetailDrawerProps) {
    const detailQuery = useNotificationDetail(notificationId);
    const updateMutation = useUpdateNotification();

    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");
    const [priority, setPriority] = useState<NotificationPriority>("normal");

    useEffect(() => {
        if (!detailQuery.data) return;
        setTitle(detailQuery.data.title);
        setMessage(detailQuery.data.message);
        setPriority(detailQuery.data.priority);
    }, [detailQuery.data]);

    if (!notificationId) return null;

    function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!notificationId) return;

        updateMutation.mutate({
            notificationId,
            payload: {
                title: title.trim(),
                message: message.trim(),
                priority,
            },
        });
    }

    return (
        <aside className="space-y-4 rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">Notification Details</h3>
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded border border-border px-2.5 py-1 text-xs"
                >
                    Close
                </button>
            </div>

            {detailQuery.isLoading ? (
                <p className="text-sm text-muted-foreground">Loading...</p>
            ) : detailQuery.data ? (
                <>
                    <form onSubmit={handleSave} className="space-y-3">
                        <div>
                            <label className="block text-xs text-muted-foreground">
                                Title
                            </label>
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="mt-1 w-full rounded-md border border-border bg-background px-3 py-1.5 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs text-muted-foreground">
                                Message
                            </label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                rows={3}
                                className="mt-1 w-full rounded-md border border-border bg-background px-3 py-1.5 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs text-muted-foreground">
                                Priority
                            </label>
                            <select
                                value={priority}
                                onChange={(e) =>
                                    setPriority(e.target.value as NotificationPriority)
                                }
                                className="mt-1 rounded-md border border-border bg-background px-3 py-1.5 text-sm"
                            >
                                <option value="low">low</option>
                                <option value="normal">normal</option>
                                <option value="high">high</option>
                                <option value="urgent">urgent</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={updateMutation.isPending}
                            className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted disabled:opacity-50"
                        >
                            {updateMutation.isPending ? "Saving..." : "Save changes"}
                        </button>
                    </form>

                    <NotificationRecipientsPanel notificationId={notificationId} />
                </>
            ) : null}
        </aside>
    );
}