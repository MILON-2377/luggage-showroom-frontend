"use client";

import ProductCard from "@/src/feature/common/components/product-card/ProductCard";
import type { PublicProductListItem } from "../types/product.types";

export const productGridLayout =
  "grid grid-cols-1 gap-5 min-[540px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4";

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
      className={`${productGridLayout} transition-opacity duration-200 ${
        isFetching ? "opacity-65" : "opacity-100"
      }`}
    >
      {products.map((product) => (
        <ProductCard
          arched
          key={product.product_id}
          product={product}
          onInquire={() => onInquire(product)}
        />
      ))}
    </div>
  );
}
