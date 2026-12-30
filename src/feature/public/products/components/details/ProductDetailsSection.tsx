"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";
import { recordPageView } from "@/src/feature/public/visitor/api/visitor.api";
import { getOrCreateVisitorId } from "@/src/feature/public/visitor/utils/visitor-cookie";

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

function ProductDetailsSkeleton({ isZh }: { isZh: boolean }) {
  const block =
    "relative overflow-hidden rounded-lg bg-linear-to-r from-[#d3c4ac] via-[#e6dac7] to-[#d3c4ac] motion-safe:animate-pulse";

  const line = (width: string, height = "h-3") => (
    <div aria-hidden="true" className={`${block} ${height} ${width}`} />
  );

  return (
    <section
      role="status"
      className="min-h-[calc(100vh-5rem)] bg-background pb-20 text-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="flex items-center gap-3 py-7 text-xs"
        >
          {line("w-12")}
          <span className="text-[#b19361]">›</span>
          {line("w-16")}
          <span className="text-[#b19361]">›</span>
          {line("w-20")}
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="min-w-0 border-t border-border pt-5">
            {line("w-36")}

            <div className="mt-5 grid gap-4 sm:grid-cols-[64px_minmax(0,1fr)]">
              <div
                aria-hidden="true"
                className="order-2 flex gap-2 sm:order-1 sm:flex-col"
              >
                {[0, 1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className={`${block} aspect-[4/5] w-[16%] sm:w-full`}
                  />
                ))}
              </div>

              <div className="relative order-1 flex aspect-[4/5] flex-col items-center justify-center gap-6 rounded-t-[100px] rounded-b-2xl border border-accent/30 bg-linear-to-br from-accent/15 via-surface to-surface-muted shadow-[12px_18px_0_-8px_rgba(165,139,101,.12),0_30px_60px_-40px_rgba(0,0,0,.3)] sm:order-2 sm:rounded-t-[130px]">
                <div
                  aria-hidden="true"
                  className="relative grid size-20 place-items-center rounded-full bg-[#fffaf0] shadow-[0_6px_18px_#875a2820]"
                >
                  <span className="absolute inset-0 rounded-full border-2 border-[#dcc6a2] border-t-[#78162a] border-r-[#be8843] motion-safe:animate-spin motion-safe:[animation-duration:1.5s]" />

                  <svg
                    viewBox="0 0 40 40"
                    className="size-10 text-[#78162a]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="12" width="32" height="22" rx="6" />
                    <path d="M14 12V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3M4 20h32" />
                    <path
                      d="M28 20v5"
                      stroke="#ad7936"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>

                <span className="px-3 text-center font-serif text-lg text-[#681328] sm:text-xl">
                  {isZh ? "正在加载产品详情…" : "Loading product details…"}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-7 pt-2 sm:pt-4 lg:pt-1">
            <div className="flex items-center justify-between gap-6">
              {line("w-44", "h-3")}
              {line("w-16", "h-3")}
            </div>

            {line("w-3/4", "h-12 sm:h-16")}

            <div className="flex gap-7 border-y border-[#a58b6040] py-5">
              <div className="space-y-3">
                {line("w-24", "h-2")}
                {line("w-20", "h-7")}
              </div>

              <div className="space-y-3">
                {line("w-32", "h-2")}
                {line("w-24", "h-7")}
              </div>
            </div>

            <div className="space-y-4">
              {line("w-2/5", "h-4")}
              {line("w-full")}
              {line("w-[92%]")}
              {line("w-3/4")}
            </div>

            <div
              aria-hidden="true"
              className="space-y-3 rounded-2xl border border-[#cfbd9a] bg-[#eee8d8] p-5 sm:p-6"
            >
              {line("w-full")}
              {line("w-[90%]")}
              {line("w-2/3")}
            </div>

            <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
              {line("w-full", "h-12 sm:h-14")}
              {line("w-full", "h-12 sm:h-14")}
            </div>

            <div className="grid grid-cols-2 gap-5 border-t border-[#a58b6040] pt-6 sm:gap-8">
              {[0, 1].map((item) => (
                <div key={item} className="space-y-3">
                  {line("w-8", "h-5")}
                  {line("w-3/4", "h-3")}
                  {line("w-full")}
                  {line("w-4/5")}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-3 border-t border-[#a58b6040] pt-6 sm:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              aria-hidden="true"
              className="space-y-3 rounded-xl border border-[#d8cfbc] bg-white/40 p-4"
            >
              {line("w-1/3", "h-3")}
              {line("w-full")}
              {line("w-2/3")}
            </div>
          ))}
        </div>
      </div>
    </section>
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

  const trackedProductRef = useRef<string | null>(null);

  useEffect(() => {
    if (!product) {
      return;
    }

    const trackingKey = `${window.location.pathname}:${product.product_id}`;

    if (trackedProductRef.current === trackingKey) {
      return;
    }

    trackedProductRef.current = trackingKey;

    const searchParams = new URLSearchParams(window.location.search);

    void recordPageView({
      anonymous_id: getOrCreateVisitorId(),
      path: window.location.pathname,
      product_slug: product.slug,
      language: locale,
      referrer_url: document.referrer || null,
      utm_source: searchParams.get("utm_source"),
      utm_medium: searchParams.get("utm_medium"),
      utm_campaign: searchParams.get("utm_campaign"),
      utm_term: searchParams.get("utm_term"),
      utm_content: searchParams.get("utm_content"),
    }).catch(() => {
      // Page-view tracking must not interrupt product browsing.
    });
  }, [product, locale]);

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
        .map((media) => media.url)
        .filter(Boolean)
    : [];

  if (isLoading) {
    return <ProductDetailsSkeleton isZh={isZh} />;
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