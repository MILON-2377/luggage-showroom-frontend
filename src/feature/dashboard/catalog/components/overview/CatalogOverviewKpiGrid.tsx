"use client";

import type {
  AttributeOverviewSummary,
  CategoryOverviewSummary,
  ProductOverviewSummary,
} from "../../types/catalog-overview.types";

type CatalogOverviewKpiGridProps = {
  products: ProductOverviewSummary;
  categories: CategoryOverviewSummary;
  attributes: AttributeOverviewSummary;
};

export function CatalogOverviewKpiGrid({
  products,
  categories,
  attributes,
}: CatalogOverviewKpiGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article className="rounded-xl border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground">Total Products</p>
        <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">
          {products.total_products}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {products.published_products} published · {products.draft_products} draft
        </p>
      </article>

      <article className="rounded-xl border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground">Featured Products</p>
        <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">
          {products.featured_products}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Highlighted in catalog
        </p>
      </article>

      <article className="rounded-xl border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground">Categories</p>
        <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">
          {categories.total_categories}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {categories.active_categories} active · {categories.parent_categories} parent ·{" "}
          {categories.subcategories} sub
        </p>
      </article>

      <article className="rounded-xl border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground">Attributes</p>
        <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">
          {attributes.total_attributes}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {attributes.custom_allowed_attributes} custom allowed
        </p>
      </article>
    </div>
  );
}