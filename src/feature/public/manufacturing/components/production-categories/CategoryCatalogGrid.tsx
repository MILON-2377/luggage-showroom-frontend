"use client";

import Link from "next/link";
import { Images } from "lucide-react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import type { ManufacturingCopy } from "../../types/manufacturing.types";
import ManufacturingSurface from "../shared/ManufacturingSurface";
import ProductionCategoryCard from "./ProductionCategoryCard";
import type { CategoryCatalogItem } from "./category-catalog.helpers";

interface CategoryCatalogGridProps {
  copy: ManufacturingCopy;
  items: CategoryCatalogItem[];
  totalVisible: number;
  focusedId: string | null;
  activeCategoryName: string;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  onRetry: () => void;
  onSelectItem: (item: CategoryCatalogItem) => void;
  onShowAll: () => void;
}

export default function CategoryCatalogGrid({
  copy,
  items,
  totalVisible,
  focusedId,
  activeCategoryName,
  isLoading,
  isError,
  error,
  onRetry,
  onSelectItem,
  onShowAll,
}: CategoryCatalogGridProps) {
  const c = copy.categories;
  const p = copy.photos;

  if (isLoading && !items.length) {
    return (
      <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <ManufacturingSurface key={idx} className="h-80 animate-pulse p-6">
            <div className="h-44 rounded-2xl bg-muted" />
            <div className="mt-5 h-6 w-2/3 rounded bg-muted" />
            <div className="mt-3 h-4 w-1/2 rounded bg-muted" />
          </ManufacturingSurface>
        ))}
      </div>
    );
  }

  if (isError && !items.length) {
    return (
      <ManufacturingSurface className="mt-5 p-8">
        <h3 className="font-serif text-3xl">{p.unavailable}</h3>
        <p className="mt-3 text-sm text-secondary">
          {error instanceof Error ? error.message : p.empty}
        </p>
        <Button className="mt-6" onClick={onRetry}>
          {c.reset}
        </Button>
      </ManufacturingSurface>
    );
  }

  if (!totalVisible) {
    return (
      <ManufacturingSurface className="mt-5 p-8">
        <Images className="mb-5 size-10 text-accent" strokeWidth={1} />
        <h3 className="font-serif text-3xl">{activeCategoryName}</h3>
        <p className="mt-4 max-w-2xl text-base leading-8 text-secondary">
          {p.empty}
        </p>
        <Link href="#manufacturing-inquiry" className={buttonVariants({ className: "mt-6" })}>
          {c.contact}
        </Link>
      </ManufacturingSurface>
    );
  }

  return (
    <>
      <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ProductionCategoryCard
            key={item.id}
            photo={item}
            label={
              item.kind === "local"
                ? p.local
                : item.childrenCount > 0
                  ? `${item.childrenCount} sub-categories`
                  : p.reference
            }
            action={p.select}
            unavailable={p.unavailable}
            selected={focusedId === item.id}
            onSelect={() => onSelectItem(item)}
          />
        ))}
      </div>

      {totalVisible > items.length && (
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" onClick={onShowAll}>
            {p.show} ({totalVisible})
          </Button>
        </div>
      )}
    </>
  );
}