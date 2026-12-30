"use client";

import type {
  AttributeOverviewDataTypeCount,
  CategoryOverviewStatusCount,
  ProductOverviewStatusCount,
} from "../../types/catalog-overview.types";

type CatalogOverviewBreakdownsProps = {
  productStatusCounts: ProductOverviewStatusCount[];
  categoryStatusCounts: CategoryOverviewStatusCount[];
  attributeDataTypeCounts: AttributeOverviewDataTypeCount[];
};

export function CatalogOverviewBreakdowns({
  productStatusCounts,
  categoryStatusCounts,
  attributeDataTypeCounts,
}: CatalogOverviewBreakdownsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Products by Status</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {productStatusCounts.map((row) => (
            <li
              key={String(row.status)}
              className="flex items-center justify-between"
            >
              <span className="capitalize text-muted-foreground">
                {String(row.status)}
              </span>
              <span className="font-mono tabular-nums">{row.count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Categories by Status</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {categoryStatusCounts.map((row) => (
            <li
              key={String(row.status)}
              className="flex items-center justify-between"
            >
              <span className="capitalize text-muted-foreground">
                {String(row.status)}
              </span>
              <span className="font-mono tabular-nums">{row.count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Attributes by Data Type</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {attributeDataTypeCounts.map((row) => (
            <li
              key={String(row.data_type)}
              className="flex items-center justify-between"
            >
              <span className="font-mono text-xs text-muted-foreground">
                {String(row.data_type)}
              </span>
              <span className="font-mono tabular-nums">{row.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}