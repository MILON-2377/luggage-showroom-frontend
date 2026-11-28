"use client";

type CatalogSkeletonVariant = "table" | "form" | "detail";

type CatalogSkeletonProps = {
  variant?: CatalogSkeletonVariant;
  rows?: number;
  className?: string;
};

export function CatalogSkeleton({
  variant = "table",
  rows = 5,
  className = "",
}: CatalogSkeletonProps) {
  const safeRows = Math.max(1, Math.min(20, Math.trunc(rows)));

  if (variant === "form") {
    return (
      <div
        aria-busy="true"
        aria-label="Loading form"
        className={`space-y-6 ${className}`}
      >
        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="h-4 w-36 animate-pulse rounded bg-[#e2c387]/15" />
          <div className="h-3 w-64 animate-pulse rounded bg-[#e2c387]/10" />

          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            {Array.from({ length: safeRows }).map((_, idx) => (
              <div key={idx} className="space-y-2">
                <div className="h-3 w-24 animate-pulse rounded bg-[#e2c387]/10" />
                <div className="h-9 w-full animate-pulse rounded-lg border border-[var(--border)] bg-[#e2c387]/[0.06]" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <div className="h-9 w-24 animate-pulse rounded-lg border border-[var(--border)] bg-[#e2c387]/[0.06]" />
          <div className="h-9 w-32 animate-pulse rounded-lg bg-[#e2c387]/20" />
        </div>
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div
        aria-busy="true"
        aria-label="Loading details"
        className={`space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      >
        <div className="h-5 w-48 animate-pulse rounded bg-[#e2c387]/15" />
        <div className="h-3 w-80 max-w-full animate-pulse rounded bg-[#e2c387]/10" />

        <div className="space-y-3 pt-3">
          {Array.from({ length: safeRows }).map((_, idx) => (
            <div
              key={idx}
              className="h-10 w-full animate-pulse rounded-lg border border-[var(--border)] bg-[#e2c387]/[0.06]"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-busy="true"
      aria-label="Loading table"
      className={`overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
        <div className="h-3 w-24 animate-pulse rounded bg-[#e2c387]/15" />
        <div className="h-3 w-16 animate-pulse rounded bg-[#e2c387]/10" />
      </div>

      <div className="divide-y divide-[var(--border)]">
        {Array.from({ length: safeRows }).map((_, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between gap-4 px-4 py-3.5"
          >
            <div className="h-4 w-40 animate-pulse rounded bg-[#e2c387]/10" />
            <div className="hidden h-3 w-28 animate-pulse rounded bg-[#e2c387]/[0.08] sm:block" />
            <div className="h-4 w-20 animate-pulse rounded bg-[#e2c387]/10" />
            <div className="h-7 w-16 animate-pulse rounded-lg bg-[#e2c387]/[0.08]" />
          </div>
        ))}
      </div>
    </div>
  );
}