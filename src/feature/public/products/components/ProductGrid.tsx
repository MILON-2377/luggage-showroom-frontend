"use client";

import ProductCard from "@/src/feature/common/components/product-card/ProductCard";
import type { PublicProductListItem } from "../types/product.types";

interface ProductGridProps {
  products: PublicProductListItem[];
  isFetching?: boolean;
  onInquire: (product: PublicProductListItem) => void;
}

export default function ProductGrid({
  products,
  isFetching = false,
  onInquire,
}: ProductGridProps) {
  return (
    <div
      aria-busy={isFetching}
      className={`grid gap-6 sm:grid-cols-2 xl:grid-cols-3 transition-opacity duration-200 ${
        isFetching ? "opacity-65" : "opacity-100"
      }`}
    >
      {products.map((product) => (
        <ProductCard
          key={product.product_id}
          product={product}
          onInquire={() => onInquire(product)}
        />
      ))}
    </div>
  );
}