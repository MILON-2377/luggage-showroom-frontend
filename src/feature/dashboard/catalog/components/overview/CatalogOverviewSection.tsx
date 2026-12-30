"use client";

import { useCatalogOverview } from "../../hooks/useCatalogOverview";
import { CatalogOverviewBreakdowns } from "./CatalogOverviewBreakdowns";
import { CatalogOverviewKpiGrid } from "./CatalogOverviewKpiGrid";
import { CatalogRecentProductsTable } from "./atalogRecentProductsTable"; 

export function CatalogOverviewSection() {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useCatalogOverview();

  if (isLoading) {
    return (
      <section aria-label="Catalog overview" className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-xl border border-border bg-muted/40"
            />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section
        aria-label="Catalog overview"
        className="rounded-xl border border-destructive/40 bg-destructive/5 p-6"
      >
        <p className="text-sm font-medium text-destructive">
          {error instanceof Error
            ? error.message
            : "Failed to load catalog overview."}
        </p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-3 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted"
        >
          Retry
        </button>
      </section>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <section aria-label="Catalog overview" className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold">Catalog Summary</h2>
        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted disabled:opacity-50"
        >
          {isFetching ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <CatalogOverviewKpiGrid
        products={data.products}
        categories={data.categories}
        attributes={data.attributes}
      />

      <CatalogOverviewBreakdowns
        productStatusCounts={data.products.status_counts}
        categoryStatusCounts={data.categories.status_counts}
        attributeDataTypeCounts={data.attributes.data_type_counts}
      />

      <CatalogRecentProductsTable items={data.recent_products} />
    </section>
  );
}