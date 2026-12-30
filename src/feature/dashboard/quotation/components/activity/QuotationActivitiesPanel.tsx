// src/feature/dashboard/quotation/components/QuotationActivitiesPanel.tsx
"use client";

import { Activity } from "lucide-react";

import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { useQuotationActivitiesQuery } from "../../hooks/useQuotations";

type QuotationActivitiesPanelProps = {
    quotationId: string;
};

function formatDateTime(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function formatActionLabel(action: string): string {
    return action
        .split("_")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export function QuotationActivitiesPanel({
    quotationId,
}: QuotationActivitiesPanelProps) {
    const activitiesQuery = useQuotationActivitiesQuery(quotationId);
    const items = activitiesQuery.data?.items ?? [];

    return (
        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="border-b border-[var(--border)] pb-3">
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                    Activity Log
                </h2>
                <p className="text-xs text-[var(--muted-foreground)]">
                    Audit trail of quotation lifecycle and customer interactions
                </p>
            </div>

            {activitiesQuery.isLoading ? (
                <CatalogSkeleton variant="detail" rows={4} />
            ) : activitiesQuery.isError ? (
                <CatalogErrorState
                    error={activitiesQuery.error}
                    fallbackMessage="Unable to load activity log."
                    onRetry={() => void activitiesQuery.refetch()}
                />
            ) : items.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No activities recorded yet.
                </p>
            ) : (
                <ul className="divide-y divide-[var(--border)]">
                    {items.map((activity) => (
                        <li
                            key={activity.activity_id}
                            className="flex flex-wrap items-start justify-between gap-2 py-3 text-xs"
                        >
                            <div className="flex items-start gap-2.5">
                                <Activity
                                    className="mt-0.5 size-3.5 shrink-0 text-[#e2c387]"
                                    aria-hidden="true"
                                />
                                <div>
                                    <div className="font-medium text-[var(--foreground)]">
                                        {formatActionLabel(activity.action)}
                                    </div>
                                    <div className="text-[11px] text-[var(--muted-foreground)]">
                                        Actor: {activity.actor_type}
                                        {activity.actor_admin_id
                                            ? ` (${activity.actor_admin_id.slice(0, 8)}…)`
                                            : ""}
                                    </div>
                                    {activity.metadata &&
                                        Object.keys(activity.metadata).length >
                                            0 && (
                                            <pre className="mt-1.5 overflow-x-auto rounded border border-[var(--border)] bg-black/20 px-2 py-1 font-mono text-[10px] text-[var(--muted-foreground)]">
                                                {JSON.stringify(
                                                    activity.metadata,
                                                    null,
                                                    2,
                                                )}
                                            </pre>
                                        )}
                                </div>
                            </div>

                            <span className="text-[11px] text-[var(--muted-foreground)]">
                                {formatDateTime(activity.created_at)}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}