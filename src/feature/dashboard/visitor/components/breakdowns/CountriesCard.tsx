// src/feature/dashboard/visitor/components/breakdowns/CountriesCard.tsx
"use client";

import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import type { VisitorCountryItemResponse } from "../../types/visitor.types";
import { SectionSkeleton } from "@/src/feature/common/components/feedback/SectionSkeletion";

type CountriesCardProps = {
    items: VisitorCountryItemResponse[];
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    onRetry?: () => void;
    onSelectCountry?: (countryCode: string) => void;
};

export function CountriesCard({
    items,
    isLoading = false,
    isError = false,
    error,
    onRetry,
    onSelectCountry,
}: CountriesCardProps) {
    if (isLoading) return <SectionSkeleton variant="card" rows={4} />;
    if (isError) {
        return (
            <CatalogErrorState
                error={error}
                fallbackMessage="Unable to load visitor countries."
                onRetry={onRetry}
            />
        );
    }

    const maxSessions = Math.max(1, ...items.map((item) => item.sessions));

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <h2 className="mb-3 text-sm font-semibold text-[var(--foreground)]">
                Top Countries
            </h2>

            {items.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No country data for this range.
                </p>
            ) : (
                <ul className="space-y-2.5 text-xs">
                    {items.map((row) => {
                        const pct = Math.round((row.sessions / maxSessions) * 100);
                        return (
                            <li key={row.country_code} className="space-y-1">
                                <div className="flex items-center justify-between gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onSelectCountry?.(row.country_code)
                                        }
                                        className="font-mono font-medium text-[var(--foreground)] hover:text-[#e2c387]"
                                    >
                                        {row.country_code}
                                    </button>
                                    <span className="text-[var(--muted-foreground)]">
                                        {row.sessions.toLocaleString()} sessions ·{" "}
                                        {row.unique_visitors.toLocaleString()}
                                    </span>
                                </div>
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]/60">
                                    <div
                                        className="h-full rounded-full bg-emerald-400/80"
                                        style={{ width: `${pct}%` }}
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