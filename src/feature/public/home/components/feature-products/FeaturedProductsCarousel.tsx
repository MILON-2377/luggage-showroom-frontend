"use client";

import type { RefObject } from "react";

import ProductCard from "@/src/feature/common/components/product-card/ProductCard";

import type { HomeFeaturedProductItem } from "../../types/feature-products.types";

interface FeaturedProductsCarouselProps {
  items: HomeFeaturedProductItem[];
  scrollContainerRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
}

export default function FeaturedProductsCarousel({
  items,
  scrollContainerRef,
  onScroll,
}: FeaturedProductsCarouselProps) {
  return (
    <div
      ref={scrollContainerRef}
      onScroll={onScroll}
      className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map((item) => (
        <div
          key={item.product_id || item.slug}
          className="min-w-[300px] flex-1 snap-start sm:min-w-[340px] lg:min-w-[calc(25%-18px)]"
        >
          <ProductCard product={item} redirectToInquiryOnAdd />
        </div>
      ))}
    </div>
  );
}