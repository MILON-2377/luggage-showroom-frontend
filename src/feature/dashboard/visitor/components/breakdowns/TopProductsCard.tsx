// src/feature/dashboard/visitor/components/breakdowns/TopProductsCard.tsx
"use client";

import { useState } from "react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import type { VisitorTopProductsResponse } from "../../types/visitor.types";
import { SectionSkeleton } from "@/src/feature/common/components/feedback/SectionSkeletion";

type TopProductsCardProps = {
    data?: VisitorTopProductsResponse;
    isLoading?: boolean;
    isError?: boolean;
    error?: unknown;
    onRetry?: () => void;
};

export function TopProductsCard({
    data,
    isLoading = false,
    isError = false,
    error,
    onRetry,
}: TopProductsCardProps) {
    const [tab, setTab] = useState<"products" | "categories">("products");

    if (isLoading) return <SectionSkeleton variant="card" rows={4} />;
    if (isError || !data) {
        return (
            <CatalogErrorState
                error={error}
                fallbackMessage="Unable to load top products."
                onRetry={onRetry}
            />
        );
    }

    const items = tab === "products" ? data.products : data.categories;

    return (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                    Catalog Engagement
                </h2>
                <div className="flex items-center gap-1">
                    {(["products", "categories"] as const).map((key) => (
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
                            {key === "products" ? "Products" : "Categories"}
                        </Button>
                    ))}
                </div>
            </div>

            {items.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No {tab} views in this range.
                </p>
            ) : (
                <ul className="divide-y divide-[var(--border)] text-xs">
                    {items.map((item) => {
                        const id =
                            "product_id" in item
                                ? item.product_id
                                : item.category_id;
                        return (
                            <li
                                key={id}
                                className="flex items-center justify-between gap-2 py-2"
                            >
                                <div className="min-w-0">
                                    <p className="truncate font-medium text-[var(--foreground)]">
                                        {item.name}
                                    </p>
                                    <p className="truncate font-mono text-[11px] text-[var(--muted-foreground)]">
                                        /{item.slug}
                                    </p>
                                </div>
                                <span className="shrink-0 text-[var(--muted-foreground)]">
                                    {item.page_views.toLocaleString()} views ·{" "}
                                    {item.unique_visitors.toLocaleString()}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}