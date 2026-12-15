"use client";

import { useState, type MouseEvent } from "react";
import { flyProductToInquiryBasket } from "@/src/feature/public/inquiry/components/presentation/flyToInquiryBasket";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Check, Package, Plus } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useInquiryBasket } from "@/src/feature/public/inquiry";
import { useLanguage } from "@/src/providers";

import type { PublicProductListItem } from "../types/product.types";

interface ProductCardProps {
  product: PublicProductListItem;
  onInquire?: () => void;
}

function formatStartingPrice(
  price: string | number | null,
  currency: string | null,
): string | null {
  if (price === null || price === undefined || String(price).trim() === "") {
    return null;
  }
  const numeric = Number(price);
  const formatted = Number.isFinite(numeric)
    ? numeric.toLocaleString(undefined, {
        minimumFractionDigits: numeric % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
      })
    : String(price);

  return currency ? `${currency} ${formatted}` : formatted;
}

export default function ProductCard({
  product,
  onInquire,
}: ProductCardProps) {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const isZh = locale === "zh";
  const c = t.productPage;

  const { isFull, addCatalogProduct } = useInquiryBasket();
  const [justAdded, setJustAdded] = useState(false);

  const reducedMotion = useReducedMotion();
  const [failedImage, setFailedImage] = useState<string | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(pointerX, {
    stiffness: 130,
    damping: 22,
  });

  const rotateY = useSpring(pointerY, {
    stiffness: 130,
    damping: 22,
  });

  const detailsHref = `/products/${encodeURIComponent(product.product_id)}`;
  const imageUrl = product.primary_image?.url ?? null;
  const priceLabel = formatStartingPrice(
    product.starting_price,
    product.currency,
  );

  function resetTilt() {
    pointerX.set(0);
    pointerY.set(0);
  }

  function handleAddToInquiry(event: MouseEvent<HTMLButtonElement>) {
    const result = addCatalogProduct({
      productId: product.product_id,
      productName: product.name,
      productCode: product.product_code,
      currency: product.currency ?? "",
      quantity: 1,
    });

    if (!result.ok) return;

    flyProductToInquiryBasket(event.currentTarget, product.product_id);

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
    onInquire?.();
  }

  return (
    <motion.article
      data-inquiry-product={product.product_id}
      onPointerMove={(event) => {
        if (
          reducedMotion ||
          event.pointerType === "touch" ||
          !window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
          return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        pointerX.set(-y * 10);
        pointerY.set(x * 14);
      }}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      style={{
        rotateX: reducedMotion ? 0 : rotateX,
        rotateY: reducedMotion ? 0 : rotateY,
        transformPerspective: 1200,
      }}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-t-[999px] rounded-b-xl border border-primary/5 bg-surface shadow-[0_12px_35px_-24px_rgba(0,0,0,0.25)] transition-[box-shadow,border-color] duration-500 hover:border-accent/30 hover:shadow-[0_30px_65px_-30px_rgba(0,0,0,0.35)] motion-reduce:transition-none"
    >
      {/* Arched product stage */}
      <div className="relative isolate aspect-[4/5] overflow-hidden bg-gradient-to-b from-accent/20 via-surface-muted to-background">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_35%_25%,rgba(255,255,255,0.55),transparent_65%)]"
        />

        {/* Quick view */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => router.push(detailsHref)}
          aria-label={`${t.productDetails.fullDetails}: ${product.name}`}
          className="absolute right-[12%] top-[15%] z-20 size-10 rounded-full text-secondary"
        >
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Button>

        {/* Floating product shadow */}
        <motion.div
          aria-hidden="true"
          animate={
            reducedMotion
              ? { scale: 1, opacity: 0.15 }
              : {
                  scale: [1, 0.85, 1],
                  opacity: [0.18, 0.1, 0.18],
                }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute bottom-[24%] left-[23%] h-7 w-[56%] rounded-[50%] bg-primary blur-xl"
        />

        {/* Product image */}
        <Link
          href={detailsHref}
          aria-label={`${t.productDetails.fullDetails}: ${product.name}`}
          className="absolute inset-x-[9%] bottom-[20%] top-[25%] flex items-center justify-center rounded-3xl outline-none [perspective:800px] focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          {imageUrl && failedImage !== imageUrl ? (
            <motion.img
              key={imageUrl}
              src={imageUrl}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setFailedImage(imageUrl)}
              initial={false}
              animate={
                reducedMotion
                  ? {
                      y: 0,
                      rotate: -10,
                      rotateY: -12,
                    }
                  : {
                      y: [0, -10, 0],
                      rotate: [-10, -7, -10],
                      rotateY: [-12, -4, -12],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none h-full w-full object-contain drop-shadow-[10px_18px_12px_rgba(0,0,0,0.2)]"
            />
          ) : (
            <Package
              aria-hidden="true"
              className="size-20 text-accent/50"
              strokeWidth={1}
            />
          )}
        </Link>

        {/* Studio caption */}
        <Link
          href={detailsHref}
          className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-lg py-2 text-[8px] font-medium uppercase tracking-[0.13em] text-secondary outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <span>{product.product_code}</span>

          <span aria-hidden="true">·</span>

          <span className="inline-flex items-center gap-1">
            {t.productDetails.fullDetails}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* Information panel */}
      <div className="flex flex-1 flex-col bg-surface px-5 pb-4 pt-6 sm:px-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-secondary">
            {product.category.name}
          </p>
          {priceLabel && (
            <span className="font-mono text-[10px] font-medium text-accent tabular-nums">
              {priceLabel}
            </span>
          )}
        </div>

        <h3 className="mt-3 min-h-[3.36em] font-serif text-[27px] font-normal leading-[1.12] tracking-tight text-primary">
          <Link
            href={detailsHref}
            className="rounded text-left outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            {product.name}
          </Link>
        </h3>

        <Button
          type="button"
          variant="outline"
          onClick={() => router.push(detailsHref)}
          className="mt-4 w-full justify-between gap-3 rounded-xl text-xs"
        >
          <span>{t.productDetails.fullDetails}</span>
          <ArrowUpRight className="size-4 text-accent" aria-hidden="true" />
        </Button>

        {product.short_description && (
          <p className="mt-3 line-clamp-2 text-[11px] leading-6 text-secondary">
            {product.short_description}
          </p>
        )}

        {/* Action footer */}
        <div className="mt-auto pt-6">
          <div className="flex min-h-14 items-center justify-between gap-3 border-t border-border pt-3">
            <span className="text-[10px] text-secondary">
              {justAdded
                ? isZh
                  ? "已加入询盘清单"
                  : "Added to inquiry list"
                : product.is_featured
                  ? c.concept
                  : product.product_code}
            </span>

            <Button
              type="button"
              variant="outline"
              size="icon"
              disabled={isFull && !justAdded}
              onClick={handleAddToInquiry}
              aria-label={`${c.inquire}: ${product.name}`}
              title={c.inquire}
              className="size-10 shrink-0 rounded-full border-border bg-surface transition-colors hover:border-accent/50"
            >
              {justAdded ? (
                <Check
                  className="size-4 text-emerald-500"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              ) : (
                <Plus className="size-4" strokeWidth={1.3} aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}