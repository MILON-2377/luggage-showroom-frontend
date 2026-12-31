"use client";

import Link from "next/link";
import { Images } from "lucide-react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import type { ManufacturingCopy } from "../../types/manufacturing.types";
import ManufacturingSurface from "../shared/ManufacturingSurface";
import ProductionCategoryCard, {
  cardFrame,
  cardMedia,
  cardBody,
} from "./ProductionCategoryCard";
import type { CategoryCatalogItem } from "./category-catalog.helpers";

const grid =
  "grid grid-cols-1 gap-[clamp(16px,1.8vw,24px)] min-[560px]:grid-cols-2 min-[800px]:grid-cols-3 min-[1024px]:grid-cols-4";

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
      <div className={grid} aria-busy="true">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className={cardFrame} aria-hidden="true">
            <div className={cardMedia} />
            <div className={cardBody}>
              <span className="rounded bg-[#f4f1e9] h-3 w-[46%]" />
              <span className="rounded bg-[#f4f1e9] h-7 w-3/4" />
              <span className="rounded bg-[#f4f1e9] mt-auto h-10 w-full" />
            </div>
            <div className="pointer-events-none absolute inset-0 [transform:translateX(100%)] bg-[linear-gradient(110deg,transparent_24%,#e4d8bf38_42%,#ffffffcf_52%,transparent_74%)] motion-safe:animate-in motion-safe:slide-in-from-left-full motion-safe:duration-[1700ms] motion-safe:ease-in-out motion-safe:repeat-infinite motion-reduce:hidden" />
          </div>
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
        <Link
          href="#manufacturing-inquiry"
          className={buttonVariants({ className: "mt-6" })}
        >
          {c.contact}
        </Link>
      </ManufacturingSurface>
    );
  }

  return (
    <>
      <div className={grid}>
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
