"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useHomeFeaturedProducts } from "../hooks/useHomeFeaturedProducts";
import FeaturedProductsCarousel from "./feature-products/FeaturedProductsCarousel";
import FeaturedProductsHeader from "./feature-products/FeaturedProductsHeader";
import {
  FeaturedProductsEmpty,
  FeaturedProductsSkeleton,
} from "./feature-products/FeaturedProductsStates";

interface FeaturedProductsSectionProps {
  limit?: number;
  currency?: string | null;
}

export default function FeaturedProductsSection({
  limit = 8,
  currency = null,
}: FeaturedProductsSectionProps) {
  const { items, isLoading, hasError, refetch } = useHomeFeaturedProducts({
    limit,
    currency,
    sort: "featured",
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScrollLeft > 4 && el.scrollLeft < maxScrollLeft - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [items.length, isLoading, updateScrollButtons]);

  const handleScroll = useCallback((direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const scrollAmount = Math.max(el.clientWidth * 0.75, 280);
    el.scrollTo({
      left:
        direction === "left"
          ? el.scrollLeft - scrollAmount
          : el.scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  }, []);

  return (
    <section id="collection" className="scroll-mt-20 relative overflow-hidden bg-[var(--background)] px-6 py-28 text-[var(--foreground)] md:py-36">
      <div className="mx-auto max-w-7xl">
        <FeaturedProductsHeader
          canScrollLeft={canScrollLeft}
          canScrollRight={canScrollRight}
          onScrollLeft={() => handleScroll("left")}
          onScrollRight={() => handleScroll("right")}
        />

        {isLoading ? (
          <FeaturedProductsSkeleton />
        ) : items.length === 0 ? (
          <FeaturedProductsEmpty hasError={hasError} onRetry={refetch} />
        ) : (
          <FeaturedProductsCarousel
            items={items}
            scrollContainerRef={scrollContainerRef}
            onScroll={updateScrollButtons}
          />
        )}
      </div>
    </section>
  );
}