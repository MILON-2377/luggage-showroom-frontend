"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import { usePublicProductDetailQuery } from "../../hooks/usePublicProducts";
import ProductBreadcrumbs from "./ProductBreadcrumbs";
import ProductDetailsGallery from "./ProductDetailsGallery";
import ProductDetailsInfo from "./ProductDetailsInfo";
import ProductDetailsTabs from "./ProductDetailsTabs";
import ProductVariantSelector from "./ProductVariantSelector";

type ProductDetailData = NonNullable<
  ReturnType<typeof usePublicProductDetailQuery>["data"]
>;
type ProductMediaItem = NonNullable<ProductDetailData["media"]>[number];

function ProductDetailsSkeleton() {
  return (
    <div
      aria-busy="true"
      className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <div className="aspect-[4/5] rounded-t-[130px] rounded-b-2xl bg-surface-muted motion-safe:animate-pulse" />
        <div className="space-y-6 py-8">
          <div className="h-5 w-1/3 rounded bg-surface-muted motion-safe:animate-pulse" />
          <div className="h-14 w-4/5 rounded bg-surface-muted motion-safe:animate-pulse" />
          <div className="h-24 rounded bg-surface-muted motion-safe:animate-pulse" />
          <div className="h-14 rounded-xl bg-surface-muted motion-safe:animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailsSection({
  productId,
}: {
  productId: string;
}) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = usePublicProductDetailQuery(productId);

  const [selection, setSelection] = useState<{
    productId: string;
    variantId: string | null;
  }>({
    productId,
    variantId: null,
  });

  const activeVariantId =
    selection.productId === productId ? selection.variantId : null;

  const selectedVariant =
    product?.variants?.find((variant) => variant.id === activeVariantId) ??
    null;

  const variantMedia = (
    selectedVariant as { media?: ProductMediaItem[] } | null
  )?.media;
  const sourceMedia =
    variantMedia && variantMedia.length > 0 ? variantMedia : product?.media;

  const sortedMedia = sourceMedia?.length
    ? [...sourceMedia]
        .sort((a, b) => {
          if (a.media_role === "primary" && b.media_role !== "primary") {
            return -1;
          }
          if (b.media_role === "primary" && a.media_role !== "primary") {
            return 1;
          }
          const orderA = a.display_order ?? Number.MAX_SAFE_INTEGER;
          const orderB = b.display_order ?? Number.MAX_SAFE_INTEGER;
          return orderA - orderB;
        })
        .map((m) => m.url)
        .filter(Boolean)
    : [];

  if (isLoading) {
    return <ProductDetailsSkeleton />;
  }

  if (isError || !product) {
    return (
      <div className="min-h-screen bg-background px-4 py-20 text-foreground sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-2xl border border-border bg-surface p-8 text-center">
          <AlertCircle
            className="mx-auto size-8 text-accent"
            aria-hidden="true"
          />
          <h1 className="mt-4 font-serif text-3xl font-normal text-primary">
            {isZh ? "无法加载产品详情" : "Product Unavailable"}
          </h1>
          <p className="mt-3 text-xs leading-6 text-secondary">
            {error?.message ||
              (isZh
                ? "该产品可能已下架或网络连接异常，请稍后重试。"
                : "This product could not be loaded right now. Please try again or return to the catalog.")}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                void refetch();
              }}
              className="gap-2 rounded-none"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              {isZh ? "重新加载" : "Retry"}
            </Button>

            <Link
              href="/product"
              className={cn(
                buttonVariants({ variant: "default" }),
                "gap-2 rounded-none",
              )}
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              {isZh ? "返回产品目录" : "Back to Catalog"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-background pb-20 text-foreground">
      <ProductBreadcrumbs name={product.name} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="min-w-0">
            <ProductDetailsGallery
              key={`${product.product_id}:${selectedVariant?.id ?? "base"}`}
              images={sortedMedia}
              name={product.name}
            />

            <ProductVariantSelector
              variants={product.variants}
              selectedVariantId={activeVariantId}
              defaultCurrency={product.currency}
              onSelect={(variantId) =>
                setSelection({ productId, variantId })
              }
            />
          </div>

          <ProductDetailsInfo
            key={`${product.product_id}:${selectedVariant?.id ?? "base"}`}
            product={product}
            selectedVariant={selectedVariant}
          />
        </div>

        <ProductDetailsTabs product={product} />
      </div>
    </section>
  );
}