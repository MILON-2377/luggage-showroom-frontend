"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Check, Package, Plus, Sparkles } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useInquiryBasket } from "@/src/feature/public/inquiry";
import { useLanguage } from "@/src/providers";

import type { CatalogProductCardItem } from "./product-card.types";

interface ProductCardProps {
  product: CatalogProductCardItem;
  arched?: boolean;
  onInquire?: () => void;
  redirectToInquiryOnAdd?: boolean;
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
  redirectToInquiryOnAdd = false,
  arched = false,
}: ProductCardProps) {
  const router = useRouter();
  const { locale, t } = useLanguage();
  const isZh = locale === "zh";
  const c = t.productPage;

  const { isFull, addCatalogProduct } = useInquiryBasket();
  const [justAdded, setJustAdded] = useState(false);
  const [failedImage, setFailedImage] = useState<string | null>(null);

  const reducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(pointerX, { stiffness: 160, damping: 24 });
  const rotateY = useSpring(pointerY, { stiffness: 160, damping: 24 });

  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22), transparent 65%)`;

  const detailsHref = `/products/${encodeURIComponent(product.product_id)}`;
  const imageUrl = product.primary_image?.url ?? null;
  const priceLabel = formatStartingPrice(
    product.starting_price,
    product.currency,
  );

  function resetTilt() {
    pointerX.set(0);
    pointerY.set(0);
    glareX.set(50);
    glareY.set(50);
  }

  function handleAddToInquiry() {
    const result = addCatalogProduct({
      productId: product.product_id,
      productName: product.name,
      productCode: product.product_code,
      currency: product.currency ?? "",
      quantity: 1,
    });

    if (!result.ok) return;

    setJustAdded(true);
    onInquire?.();

    if (redirectToInquiryOnAdd) {
      router.push("/inquiry");
      return;
    }

    setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <motion.article
      onPointerMove={(event) => {
        if (
          reducedMotion ||
          event.pointerType === "touch" ||
          !window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
          return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - bounds.left) / bounds.width;
        const py = (event.clientY - bounds.top) / bounds.height;

        pointerX.set(-(py - 0.5) * 9);
        pointerY.set((px - 0.5) * 11);
        glareX.set(px * 100);
        glareY.set(py * 100);
      }}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      style={{
        rotateX: reducedMotion ? 0 : rotateX,
        rotateY: reducedMotion ? 0 : rotateY,
        transformPerspective: 1200,
      }}
      className={
        arched
          ? "group relative flex min-w-0 flex-col overflow-hidden rounded-t-full border border-border bg-white motion-safe:transition-shadow hover:shadow-lg"
          : "group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-primary/10 bg-surface p-2 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_28px_56px_-22px_rgba(0,0,0,0.3)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      }
    >
      {/* Dynamic specular glare */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBackground }}
          className="pointer-events-none absolute inset-0 z-30 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      {/* Full-bleed vibrant image frame (~68% of card) */}
      <div
        className={
          arched
            ? "relative aspect-[15/19] w-full overflow-hidden bg-[#fbfaf7]"
            : "relative aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br from-accent/15 via-surface-muted to-background"
        }
      >
        <Link
          href={detailsHref}
          aria-label={`${t.productDetails.fullDetails}: ${product.name}`}
          className="block h-full w-full outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {imageUrl && failedImage !== imageUrl ? (
            <img
              key={imageUrl}
              src={imageUrl}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setFailedImage(imageUrl)}
              className={
                arched
                  ? "h-full w-full object-contain px-3 pt-[26%] pb-9 mix-blend-multiply motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  : "h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108 motion-reduce:transition-none"
              }
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Package
                aria-hidden="true"
                className="size-16 text-accent/50"
                strokeWidth={1.1}
              />
            </div>
          )}

          {/* Soft vignette for depth & badge contrast */}
          <div
            aria-hidden="true"
            className={
              arched
                ? "hidden"
                : "pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
            }
          />
        </Link>

        {/* Top-left floating badges */}
        <div
          className={
            arched
              ? "pointer-events-none absolute inset-x-2 bottom-2 flex justify-center [&>span:last-child]:hidden"
              : "pointer-events-none absolute left-3 top-3 z-20 flex flex-wrap items-center gap-1.5"
          }
        >
          {product.is_featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white shadow-sm">
              <Sparkles className="size-3" aria-hidden="true" />
              {c.concept}
            </span>
          )}
          <span className="rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
            {product.category.name}
          </span>
        </div>

        {/* Top-right floating quick-view button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => router.push(detailsHref)}
          aria-label={`${t.productDetails.fullDetails}: ${product.name}`}
          className={
            arched
              ? "absolute top-[10%] right-[21%] size-8 rounded-full bg-white/75 text-primary/70 hover:bg-white"
              : "absolute right-3 top-3 z-20 size-9 rounded-full bg-white/85 text-zinc-900 shadow-md backdrop-blur-md transition-all hover:scale-105 hover:bg-white"
          }
        >
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Button>

        {/* Bottom-left code overlay */}
        <span
          className={
            arched
              ? "pointer-events-none absolute top-[10%] left-[19%] flex h-8 max-w-[43%] items-center truncate font-mono text-[10px] text-secondary"
              : "pointer-events-none absolute bottom-3 left-3 z-20 font-mono text-[10px] font-medium tracking-[0.14em] text-white/95 drop-shadow"
          }
        >
          {product.product_code}
        </span>
      </div>

      {/* Compact details panel (~32% of card) */}
      <div
        className={
          arched
            ? "flex min-h-[165px] flex-1 flex-col gap-1 bg-white px-4 py-3"
            : "flex flex-1 flex-col px-2.5 pb-2 pt-3.5"
        }
      >
        <div
          className={
            arched
              ? "flex min-w-0 flex-col gap-1"
              : "flex items-start justify-between gap-2"
          }
        >
          {arched && (
            <div className="flex w-full items-center justify-between gap-1 text-[11px] text-[#946027]">
              <span className="truncate" title={product.category.name}>
                {product.category.name}
              </span>
              {priceLabel && (
                <span className="shrink-0 font-medium tabular-nums">
                  {priceLabel}
                </span>
              )}
            </div>
          )}
          <h3
            className={
              arched
                ? "line-clamp-2 w-full wrap-anywhere font-serif text-xl leading-6 text-primary group-hover:text-accent"
                : "line-clamp-1 font-serif text-xl font-medium leading-snug tracking-tight text-primary transition-colors group-hover:text-accent"
            }
          >
            <Link
              href={detailsHref}
              className="rounded outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              {product.name}
            </Link>
          </h3>

          {!arched && priceLabel && (
            <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent tabular-nums">
              {priceLabel}
            </span>
          )}
        </div>

        {product.short_description && (
          <p
            className={
              arched
                ? "line-clamp-1 text-xs text-secondary"
                : "mt-1 line-clamp-1 text-xs text-secondary"
            }
          >
            {product.short_description}
          </p>
        )}

        {/* Action row */}
        <div
          className={
            arched
              ? "mt-auto flex items-center gap-2 pt-2"
              : "mt-auto flex items-center justify-between gap-2 pt-3"
          }
        >
          <Link
            href={detailsHref}
            className={
              arched
                ? "flex min-h-10 flex-1 items-center justify-center gap-1 rounded-md border border-border bg-background px-1 text-center text-xs font-medium hover:bg-primary hover:text-white"
                : "inline-flex items-center gap-1 text-xs font-medium text-primary/80 transition-colors hover:text-accent"
            }
          >
            {justAdded
              ? isZh
                ? "已加入询盘清单"
                : "Added to inquiry"
              : t.productDetails.fullDetails}
            {!justAdded && (
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </Link>

          <Button
            type="button"
            variant={justAdded ? "default" : "outline"}
            size="icon"
            disabled={isFull && !justAdded}
            onClick={handleAddToInquiry}
            aria-label={`${c.inquire}: ${product.name}`}
            title={c.inquire}
            className={
              justAdded
                ? "size-9 shrink-0 rounded-full bg-emerald-600 text-white shadow-sm hover:bg-emerald-600"
                : "size-9 shrink-0 rounded-full border-border bg-surface text-primary transition-all hover:border-accent hover:bg-accent hover:text-white"
            }
          >
            {justAdded ? (
              <Check className="size-4" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Plus className="size-4" strokeWidth={1.6} aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
