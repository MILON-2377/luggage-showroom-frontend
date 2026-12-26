// src/feature/common/components/SectionSkeleton.tsx
"use client";

export type SectionSkeletonVariant =
    | "card"
    | "kpi-grid"
    | "chart"
    | "table"
    | "drawer";

type SectionSkeletonProps = {
    variant?: SectionSkeletonVariant;
    rows?: number;
    columns?: number;
    className?: string;
};

export function SectionSkeleton({
    variant = "card",
    rows = 4,
    columns = 4,
    className = "",
}: SectionSkeletonProps) {
    if (variant === "kpi-grid") {
        const gridCols =
            columns === 2
                ? "sm:grid-cols-2"
                : columns === 3
                  ? "sm:grid-cols-2 lg:grid-cols-3"
                  : "sm:grid-cols-2 lg:grid-cols-4";

        return (
            <div className={`grid grid-cols-1 gap-3 ${gridCols} ${className}`}>
                {Array.from({ length: rows }).map((_, idx) => (
                    <div
                        key={idx}
                        className="h-24 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                    />
                ))}
            </div>
        );
    }

    if (variant === "chart") {
        return (
            <section
                className={`space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
            >
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-1.5">
                        <div className="h-4 w-36 animate-pulse rounded bg-[var(--border)]/60" />
                        <div className="h-3 w-48 animate-pulse rounded bg-[var(--border)]/60" />
                    </div>
                    <div className="h-8 w-52 animate-pulse rounded bg-[var(--border)]/60" />
                </div>
                <div className="h-60 w-full animate-pulse rounded-lg border border-[var(--border)] bg-[var(--background)]/40" />
            </section>
        );
    }

    if (variant === "table") {
        return (
            <div className={`space-y-2.5 ${className}`}>
                <div className="h-9 w-full animate-pulse rounded-lg bg-[var(--border)]/50" />
                {Array.from({ length: rows }).map((_, idx) => (
                    <div
                        key={idx}
                        className="h-12 w-full animate-pulse rounded-lg border border-[var(--border)] bg-[var(--background)]/40"
                    />
                ))}
            </div>
        );
    }

    if (variant === "drawer") {
        return (
            <div className={`space-y-4 ${className}`}>
                <div className="grid grid-cols-2 gap-3">
                    {Array.from({ length: 4 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="h-14 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--background)]/40"
                        />
                    ))}
                </div>
                <div className="space-y-2">
                    {Array.from({ length: rows }).map((_, idx) => (
                        <div
                            key={idx}
                            className="h-8 animate-pulse rounded-md bg-[var(--border)]/50"
                        />
                    ))}
                </div>
            </div>
        );
    }

    // Default: "card"
    return (
        <section
            className={`space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
        >
            <div className="h-4 w-36 animate-pulse rounded bg-[var(--border)]/60" />
            <div className="space-y-2.5">
                {Array.from({ length: rows }).map((_, idx) => (
                    <div
                        key={idx}
                        className="h-8 w-full animate-pulse rounded-lg bg-[var(--background)]/50"
                    />
                ))}
            </div>
        </section>
    );
}