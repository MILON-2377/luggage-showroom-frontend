// src/app/(dashboard)/dashboard/visitors/page.tsx
import type { Metadata } from "next";

import { VisitorAnalyticsView } from "@/src/feature/dashboard/visitor";

export const metadata: Metadata = {
    title: "Visitor Analytics | Dashboard",
    description:
        "Monitor visitor traffic trends, top pages, referrers, devices, countries, and session trails.",
};

export default function VisitorsDashboardPage() {
    return (
        <main className="space-y-6 p-4 md:p-6">
            <header className="space-y-1">
                <h1 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                    Visitor Analytics
                </h1>
                <p className="text-sm text-[var(--muted-foreground)]">
                    Track real-time activity, traffic trends, catalog engagement, and individual session journeys.
                </p>
            </header>

            <VisitorAnalyticsView />
        </main>
    );
}