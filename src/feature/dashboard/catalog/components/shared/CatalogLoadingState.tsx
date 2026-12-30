"use client";

import { Loader2 } from "lucide-react";

type CatalogLoadingVariant = "panel" | "inline";

type CatalogLoadingStateProps = {
    message?: string;
    variant?: CatalogLoadingVariant;
    className?: string;
};

export function CatalogLoadingState({
    message = "Loading catalog data...",
    variant = "panel",
    className = "",
}: CatalogLoadingStateProps) {
    if (variant === "inline") {
        return (
            <span
                role="status"
                aria-live="polite"
                className={`inline-flex items-center gap-2 text-xs text-[var(--muted-foreground)] ${className}`}
            >
                <Loader2
                    className="size-3.5 shrink-0 animate-spin text-[#e2c387]"
                    aria-hidden="true"
                />
                <span>{message}</span>
            </span>
        );
    }

    return (
        <div
            role="status"
            aria-live="polite"
            className={`flex items-center justify-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-xs text-[var(--muted-foreground)] ${className}`}
        >
            <Loader2
                className="size-4 shrink-0 animate-spin text-[#e2c387]"
                aria-hidden="true"
            />
            <span className="text-[var(--foreground)]/80">{message}</span>
        </div>
    );
}