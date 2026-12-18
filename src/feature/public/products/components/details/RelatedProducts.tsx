"use client";

import { useRouter } from "next/navigation";
import { useLanguage } from "@/src/providers";
import ProductCard from "@/src/feature/common/components/product-card/ProductCard";
import type { CatalogProductCardItem } from "@/src/feature/common/components/product-card/product-card.types";

export default function RelatedProducts({
  products,
  currentProductId,
}: {
  products: CatalogProductCardItem[];
  currentProductId?: string;
}) {
  const { t } = useLanguage();
  const router = useRouter();

  const visible = products.filter(
    (product) =>
      Boolean(product.product_id) && product.product_id !== currentProductId,
  );

  if (!visible.length) return null;

  return (
    <section className="mt-20 border-t border-border pt-10">
      <p className="text-[10px] uppercase tracking-[.2em] text-accent">
        {t.productDetails.relatedEyebrow}
      </p>
      <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
        {t.productDetails.relatedTitle}
      </h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <ProductCard
            key={product.product_id}
            product={product}
            redirectToInquiryOnAdd
            onInquire={() =>
              router.push(
                `/inquiry?product=${encodeURIComponent(product.product_id)}`,
              )
            }
          />
        ))}
      </div>
    </section>
  );
}