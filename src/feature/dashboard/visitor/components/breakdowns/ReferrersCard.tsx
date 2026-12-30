// src/feature/dashboard/visitor/components/breakdowns/ReferrersCard.tsx
"use client";

import { useState } from "react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import type { VisitorReferrersResponse } from "../../types/visitor.types";
import { SectionSkeleton } from "@/src/feature/common/components/feedback/SectionSkeletion";

type ReferrersCardProps = {
    data?: VisitorReferrersResponse;
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    onRetry?: () => void;
    onSelectReferrer?: (host: string) => void;
};

type TabKey = "referrers" | "campaigns";

export function ReferrersCard({
    data,
    isLoading = false,
    isError = false,
    error,
    onRetry,
    onSelectReferrer,
}: ReferrersCardProps) {
    const [tab, setTab] = useState<TabKey>("referrers");

    if (isLoading) return <SectionSkeleton variant="card" rows={4} />;
    if (isError || !data) {
        return (
            <CatalogErrorState
                error={error}
                fallbackMessage="Unable to load referrers and campaigns."
                onRetry={onRetry}
            />
        );
    }

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                    Traffic Sources
                </h2>
                <div className="flex items-center gap-1">
                    {(["referrers", "campaigns"] as TabKey[]).map((key) => (
                        <Button
                            key={key}
                            type="button"
                            variant={tab === key ? "outline" : "ghost"}
                            size="sm"
                            onClick={() => setTab(key)}
                            className={
                                tab === key
                                    ? "border-[#e2c387]/60 bg-[#e2c387]/15 text-[#e2c387]"
                                    : undefined
                            }
                        >
                            {key === "referrers" ? "Referrers" : "Campaigns"}
                        </Button>
                    ))}
                </div>
            </div>

            {tab === "referrers" ? (
                data.referrers.length === 0 ? (
                    <p className="text-xs text-[var(--muted-foreground)]">
                        No referrer data for this range.
                    </p>
                ) : (
                    <ul className="divide-y divide-[var(--border)] text-xs">
                        {data.referrers.map((row) => (
                            <li
                                key={row.referrer_host}
                                className="flex items-center justify-between gap-2 py-2"
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        onSelectReferrer?.(row.referrer_host)
                                    }
                                    className="truncate text-left font-medium text-[var(--foreground)] hover:text-[#e2c387]"
                                >
                                    {row.referrer_host || "Direct"}
                                </button>
                                <span className="shrink-0 text-[var(--muted-foreground)]">
                                    {row.sessions.toLocaleString()} sessions ·{" "}
                                    {row.unique_visitors.toLocaleString()}
                                </span>
                            </li>
                        ))}
                    </ul>
                )
            ) : data.campaigns.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No UTM campaign data for this range.
                </p>
            ) : (
                <ul className="divide-y divide-[var(--border)] text-xs">
                    {data.campaigns.map((camp, idx) => (
                        <li
                            key={`${camp.utm_source ?? "none"}-${camp.utm_medium ?? "none"}-${camp.utm_campaign ?? "none"}-${idx}`}
                            className="flex items-center justify-between gap-2 py-2"
                        >
                            <span className="truncate text-[var(--foreground)]">
                                {[
                                    camp.utm_source,
                                    camp.utm_medium,
                                    camp.utm_campaign,
                                ]
                                    .filter(Boolean)
                                    .join(" / ") || "Unlabeled"}
                            </span>
                            <span className="shrink-0 text-[var(--muted-foreground)]">
                                {camp.sessions.toLocaleString()} sessions
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}