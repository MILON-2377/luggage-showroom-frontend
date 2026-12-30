import { Suspense } from "react";

import { NotificationsWorkspace } from "@/src/feature/dashboard/notification";

function NotificationsPageFallback() {
    return (
        <section aria-label="Notifications" className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="h-24 animate-pulse rounded-xl border border-border bg-muted/40"
                    />
                ))}
            </div>
            <div className="h-72 animate-pulse rounded-xl border border-border bg-muted/40" />
        </section>
    );
}

export default function NotificationsPage() {
    return (
        <Suspense fallback={<NotificationsPageFallback />}>
            <NotificationsWorkspace />
        </Suspense>
    );
}