// src/feature/dashboard/visitor/components/sessions/VisitorSessionDrawer.tsx
"use client";

import { X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { VISITOR_DEVICE_TYPE_LABELS } from "../../constants/visitor.constants";
import { useVisitorSessionDetailQuery } from "../../hooks/useVisitors";
import { formatDurationSeconds } from "../../utils/visitor-formatters";
import { SectionSkeleton } from "@/src/feature/common/components/feedback/SectionSkeletion";

type VisitorSessionDrawerProps = {
    sessionId: string | null;
    onClose: () => void;
};

export function VisitorSessionDrawer({
    sessionId,
    onClose,
}: VisitorSessionDrawerProps) {
    const { data, isLoading, isError, error, refetch } =
        useVisitorSessionDetailQuery(sessionId, Boolean(sessionId));

    if (!sessionId) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Visitor session detail"
            className="fixed inset-0 z-50 flex justify-end bg-black/60"
            onClick={onClose}
        >
            <aside
                className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
                    <div>
                        <h2 className="text-sm font-semibold text-[var(--foreground)]">
                            Session Detail
                        </h2>
                        <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
                            {sessionId}
                        </p>
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        aria-label="Close session drawer"
                        className="px-2"
                    >
                        <X className="size-4" aria-hidden="true" />
                    </Button>
                </div>

                {isLoading ? (
                    <SectionSkeleton variant="card" rows={5} />
                ) : isError || !data ? (
                    <CatalogErrorState
                        error={error}
                        fallbackMessage="Unable to load session details."
                        onRetry={() => refetch()}
                    />
                ) : (
                    <div className="space-y-5 text-xs">
                        <dl className="grid grid-cols-2 gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)]/40 p-3">
                            <div>
                                <dt className="text-[var(--muted-foreground)]">
                                    Duration
                                </dt>
                                <dd className="mt-0.5 font-medium text-[var(--foreground)]">
                                    {formatDurationSeconds(data.duration_seconds)}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-[var(--muted-foreground)]">
                                    Page Views
                                </dt>
                                <dd className="mt-0.5 font-medium text-[var(--foreground)]">
                                    {data.page_view_count}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-[var(--muted-foreground)]">
                                    Visitor Sessions
                                </dt>
                                <dd className="mt-0.5 font-medium text-[var(--foreground)]">
                                    {data.visitor_total_sessions}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-[var(--muted-foreground)]">
                                    Country / Lang
                                </dt>
                                <dd className="mt-0.5 font-medium text-[var(--foreground)]">
                                    {data.country_code ?? "—"} ·{" "}
                                    {data.language ?? "—"}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-[var(--muted-foreground)]">
                                    Device
                                </dt>
                                <dd className="mt-0.5 font-medium text-[var(--foreground)]">
                                    {VISITOR_DEVICE_TYPE_LABELS[data.device_type]}{" "}
                                    · {[data.browser, data.os].filter(Boolean).join(" / ")}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-[var(--muted-foreground)]">
                                    Referrer Host
                                </dt>
                                <dd className="mt-0.5 truncate font-medium text-[var(--foreground)]">
                                    {data.referrer_host ?? "Direct"}
                                </dd>
                            </div>
                        </dl>

                        {(data.utm_source ||
                            data.utm_medium ||
                            data.utm_campaign) && (
                            <div className="rounded-lg border border-[var(--border)] p-3">
                                <h3 className="mb-1.5 font-medium text-[var(--foreground)]">
                                    Campaign Attribution
                                </h3>
                                <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
                                    source={data.utm_source ?? "—"} · medium=
                                    {data.utm_medium ?? "—"} · campaign=
                                    {data.utm_campaign ?? "—"}
                                </p>
                            </div>
                        )}

                        <div>
                            <h3 className="mb-2 font-medium text-[var(--foreground)]">
                                Page View Trail ({data.page_views.length})
                            </h3>
                            <ol className="space-y-2 border-l border-[var(--border)] pl-3">
                                {data.page_views.map((pv) => (
                                    <li key={pv.id} className="space-y-0.5">
                                        <p className="font-mono text-[var(--foreground)]">
                                            {pv.path}
                                        </p>
                                        <p className="text-[11px] text-[var(--muted-foreground)]">
                                            {new Date(
                                                pv.viewed_at,
                                            ).toLocaleTimeString()}
                                            {pv.product_name
                                                ? ` · Product: ${pv.product_name}`
                                                : ""}
                                            {pv.category_name
                                                ? ` · Category: ${pv.category_name}`
                                                : ""}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {data.user_agent && (
                            <div className="rounded-lg border border-[var(--border)] bg-[var(--background)]/40 p-3">
                                <h3 className="mb-1 font-medium text-[var(--foreground)]">
                                    User Agent
                                </h3>
                                <p className="break-all font-mono text-[11px] text-[var(--muted-foreground)]">
                                    {data.user_agent}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </aside>
        </div>
    );
}