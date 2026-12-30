import type { Metadata } from "next";

import { PublicCategoriesView } from "@/src/feature/public/categories";

export const metadata: Metadata = {
  title: "Product Categories",
  description: "Browse product categories and subcategories.",
};

export default function CategoriesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 space-y-8 sm:px-6">
      <header className="max-w-2xl space-y-2 border-b border-border pb-6">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Catalog Directory
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">Categories</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Explore product families, filter by media or keyword, and jump straight into matching items.
        </p>
      </header>

      <PublicCategoriesView />
    </main>
  );
}