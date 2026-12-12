"use client";

import { useRouter } from "next/navigation";
import { useLanguage } from "@/src/providers";
import ProductCard from "../ProductCard";
import type { PublicProductListItem } from "../../types/product.types"; 

type RelatedProductItem = Pick<
  PublicProductListItem,
  | "product_id"
  | "product_code"
  | "name"
  | "slug"
  | "short_description"
  | "category"
  | "is_featured"
  | "starting_price"
  | "currency"
  | "primary_image"
>;

export default function RelatedProducts({
  products,
  currentProductId,
}: {
  products: RelatedProductItem[];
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
        {visible.map((product) => {
          const productPath = `/product/${encodeURIComponent(
            product.slug || product.product_id,
          )}`;

          return (
            <ProductCard
              key={product.product_id}
              product={product}
              onOpen={() => router.push(productPath)}
              onInquire={() =>
                router.push(
                  `/quote?product=${encodeURIComponent(product.product_id)}`,
                )
              }
            />
          );
        })}
      </div>
    </section>
  );
}