"use client";

import { Layers3, PackageCheck, Ruler } from "lucide-react";

import { useLanguage } from "@/src/providers";

import type {
  PublicProductDetail,
  PublicProductDetailVariant,
} from "../../types/product.types";
import ProductInquiryActions from "./ProductInquiryActions";

interface ProductDetailsInfoProps {
  product: PublicProductDetail;
  selectedVariant: PublicProductDetailVariant | null;
}

function formatPrice(
  amount: string | number | null | undefined,
  currency: string | null | undefined,
): string | null {
  if (amount === null || amount === undefined || String(amount).trim() === "") {
    return null;
  }
  const numeric = Number(amount);
  const formatted = Number.isFinite(numeric)
    ? numeric.toLocaleString(undefined, {
        minimumFractionDigits: numeric % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
      })
    : String(amount);

  return currency ? `${currency} ${formatted}` : formatted;
}

export default function ProductDetailsInfo({
  product,
  selectedVariant,
}: ProductDetailsInfoProps) {
  const { t, locale } = useLanguage();
  const c = t.productDetails;
  const isZh = locale === "zh";

  const basePrice = formatPrice(product.starting_price, product.currency);
  const variantPrice = selectedVariant
    ? formatPrice(
        selectedVariant.additional_price,
        selectedVariant.currency || product.currency,
      )
    : null;

  return (
    <div className="lg:sticky lg:top-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[.22em] text-accent">
        <span className="inline-flex items-center gap-2">
          <Layers3 className="size-3.5" aria-hidden="true" />
          {product.category.name}
        </span>
        <span className="font-mono text-secondary">
          {product.product_code}
        </span>
      </div>

      <h1 className="font-serif text-4xl leading-[1.12] tracking-tight text-primary sm:text-5xl">
        {product.name}
      </h1>

      {(basePrice || product.minimum_order_quantity > 0) && (
        <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-border py-4">
          {basePrice && (
            <div>
              <span className="block text-[9px] uppercase tracking-[0.18em] text-secondary">
                {isZh ? "参考起订价" : "Starting Price"}
              </span>
              <span className="mt-1 block font-mono text-lg font-medium text-accent tabular-nums">
                {basePrice}
              </span>
              {variantPrice && Number(selectedVariant?.additional_price) > 0 && (
                <span className="block font-mono text-[11px] text-secondary">
                  +{variantPrice} ({selectedVariant?.name})
                </span>
              )}
            </div>
          )}

          <div>
            <span className="block text-[9px] uppercase tracking-[0.18em] text-secondary">
              {isZh ? "最小起订量" : "Minimum Order (MOQ)"}
            </span>
            <span className="mt-1 block font-mono text-lg font-medium text-primary tabular-nums">
              {product.minimum_order_quantity.toLocaleString()}{" "}
              <span className="text-xs font-normal text-secondary">
                {isZh ? "件" : "units"}
              </span>
            </span>
          </div>
        </div>
      )}

      {product.short_description && (
        <p className="mt-6 text-sm font-medium leading-7 text-primary/90">
          {product.short_description}
        </p>
      )}

      {product.description && (
        <p className="mt-4 text-sm leading-8 text-secondary">
          {product.description}
        </p>
      )}

      <p className="my-6 rounded-xl border border-accent/20 bg-accent/5 p-4 text-xs leading-6 text-secondary">
        {c.confirmation}
      </p>

      <ProductInquiryActions
        productId={product.product_id}
        productName={product.name}
        variantId={selectedVariant?.id ?? null}
        variantLabel={
          selectedVariant
            ? `${selectedVariant.name} - ${selectedVariant.variant_value}`
            : null
        }
      />

      <div className="mt-7 grid grid-cols-2 gap-5 border-t border-border pt-6">
        {[
          { Icon: Ruler, title: c.sizing, description: c.sizingNote },
          {
            Icon: PackageCheck,
            title: c.packaging,
            description: c.packagingNote,
          },
        ].map(({ Icon, title, description }) => (
          <div key={title}>
            <Icon
              className="size-5 text-accent"
              strokeWidth={1.2}
              aria-hidden="true"
            />
            <h2 className="mt-3 text-[10px] uppercase tracking-widest">
              {title}
            </h2>
            <p className="mt-2 text-xs leading-6 text-secondary">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}