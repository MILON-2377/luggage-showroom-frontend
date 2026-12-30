"use client";

import Link from "next/link";

import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

interface FeaturedProductsHeaderProps {
  canScrollLeft: boolean;
  canScrollRight: boolean;
  onScrollLeft: () => void;
  onScrollRight: () => void;
}

export default function FeaturedProductsHeader({
  canScrollLeft,
  canScrollRight,
  onScrollLeft,
  onScrollRight,
}: FeaturedProductsHeaderProps) {
  const { t } = useLanguage();

  return (
    <div className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-t-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--bg-red)]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--secondary)]">
            {t.featuredProducts.eyebrow}
          </span>
        </div>

        <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--primary)] sm:text-5xl md:text-6xl">
          {t.featuredProducts.title}
        </h2>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--secondary)]">
          {t.featuredProducts.description}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onScrollLeft}
            disabled={!canScrollLeft}
            aria-label="Scroll featured products left"
          >
            ←
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onScrollRight}
            disabled={!canScrollRight}
            aria-label="Scroll featured products right"
          >
            →
          </Button>
        </div>

        <Link
          href="/products"
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--primary)] shadow-sm transition-all duration-300 hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--surface)]"
        >
          <span>{t.featuredProducts.viewAll}</span>
          <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}