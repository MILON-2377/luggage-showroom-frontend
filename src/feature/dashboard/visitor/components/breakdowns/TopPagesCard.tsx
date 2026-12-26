// src/feature/dashboard/visitor/components/breakdowns/TopPagesCard.tsx
"use client";

import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import type { VisitorTopPageItemResponse } from "../../types/visitor.types";
import { SectionSkeleton } from "@/src/feature/common/components/feedback/SectionSkeletion";

type TopPagesCardProps = {
    items: VisitorTopPageItemResponse[];
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    onRetry?: () => void;
};

export function TopPagesCard({
    items,
    isLoading = false,
    isError = false,
    error,
    onRetry,
}: TopPagesCardProps) {
    if (isLoading) return <SectionSkeleton variant="card" rows={4} />;
    if (isError) {
        return (
            <CatalogErrorState
                error={error}
                fallbackMessage="Unable to load top pages."
                onRetry={onRetry}
            />
        );
    }

    const maxViews = Math.max(1, ...items.map((item) => item.page_views));

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <h2 className="mb-3 text-sm font-semibold text-[var(--foreground)]">
                Top Pages
            </h2>

            {items.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No page view data for this range.
                </p>
            ) : (
                <ul className="space-y-3">
                    {items.map((item) => {
                        const widthPct = Math.round(
                            (item.page_views / maxViews) * 100,
                        );
                        return (
                            <li key={item.path} className="space-y-1">
                                <div className="flex items-center justify-between gap-2 text-xs">
                                    <span className="truncate font-mono text-[var(--foreground)]">
                                        {item.path}
                                    </span>
                                    <span className="shrink-0 text-[var(--muted-foreground)]">
                                        {item.page_views.toLocaleString()} views ·{" "}
                                        {item.unique_visitors.toLocaleString()}{" "}
                                        visitors
                                    </span>
                                </div>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]/60">
                                    <div
                                        className="h-full rounded-full bg-[#e2c387]"
                                        style={{ width: `${widthPct}%` }}
                                    />
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}