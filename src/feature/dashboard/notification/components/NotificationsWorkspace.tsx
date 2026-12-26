"use client";

import { useState } from "react";

import { useNotificationFilters } from "../hooks/useNotificationFilters";
import { useNotificationList } from "../hooks/useNotifications";
import { NotificationDetailDrawer } from "./drawer/NotificationDetailDrawer";
import { NotificationFiltersBar } from "./list/NotificationFiltersBar";
import { NotificationTable } from "./list/NotificationTable";
import { EmailOutboxStatsCards } from "./outbox/EmailOutboxStatsCards";
import { EmailOutboxTable } from "./outbox/EmailOutboxTable";
import { NotificationStatsCards } from "./stats/NotificationStatsCards";

export function NotificationsWorkspace() {
    const [tab, setTab] = useState<"notifications" | "outbox">("notifications");
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const filters = useNotificationFilters(20);
    const listQuery = useNotificationList(filters.params);

    return (
        <section className="space-y-6">
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={() => setTab("notifications")}
                    className={`rounded-md border px-3 py-1.5 text-sm font-medium ${
                        tab === "notifications"
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-background"
                    }`}
                >
                    Notifications
                </button>
                <button
                    type="button"
                    onClick={() => setTab("outbox")}
                    className={`rounded-md border px-3 py-1.5 text-sm font-medium ${
                        tab === "outbox"
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-background"
                    }`}
                >
                    Email Outbox
                </button>
            </div>

            {tab === "notifications" ? (
                <div className="space-y-6">
                    <NotificationStatsCards />

                    <NotificationFiltersBar
                        search={filters.search}
                        status={filters.status}
                        notificationType={filters.notificationType}
                        channel={filters.channel}
                        priority={filters.priority}
                        onSearchChange={filters.setSearch}
                        onStatusChange={filters.setStatus}
                        onTypeChange={filters.setNotificationType}
                        onChannelChange={filters.setChannel}
                        onPriorityChange={filters.setPriority}
                        onReset={filters.resetFilters}
                    />

                    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
                        {listQuery.data ? (
                            <NotificationTable
                                items={listQuery.data.items}
                                pagination={listQuery.data.pagination}
                                selectedId={selectedId}
                                onSelect={setSelectedId}
                                onPageChange={filters.setPage}
                            />
                        ) : (
                            <div className="h-64 animate-pulse rounded-xl border border-border bg-muted/40" />
                        )}

                        <NotificationDetailDrawer
                            notificationId={selectedId}
                            onClose={() => setSelectedId(null)}
                        />
                    </div>
                </div>
            ) : (
                <div className="space-y-6">
                    <EmailOutboxStatsCards />
                    <EmailOutboxTable />
                </div>
            )}
        </section>
    );
}