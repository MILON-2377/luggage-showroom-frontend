"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

import type { HomeFeaturedProductItem } from "../../types/feature-products.types";

const fallbackImages = [
  "/1.png",
  "/luggage_engineering_1.png",
  "/2.png",
  "/4.png",
  "/5.png",
  "/7.png",
];

const cardBackgrounds = [
  "from-[#d8c3bc]/70 via-[#e5d9d3]/50 to-[#f4f0eb]",
  "from-[#d9b8aa]/70 via-[#e6d3ca]/50 to-[#f4f0eb]",
  "from-[#c9bca0]/70 via-[#ded6c7]/50 to-[#f4f0eb]",
  "from-[#b5a49c]/70 via-[#d1c5bf]/50 to-[#f4f0eb]",
];

const colorDots = [
  ["#6f2636", "#ae7445", "#242726"],
  ["#e0b8ab", "#c9bca0", "#6f2636"],
  ["#c9bca0", "#ae7445", "#242726"],
  ["#242726", "#6f2636", "#c9bca0"],
];

function formatStartingPrice(
  price: string | number | null,
  currency: string | null,
): string | null {
  if (price === null || price === undefined || String(price).trim() === "") {
    return null;
  }

  const numeric = typeof price === "number" ? price : Number(price);
  if (!Number.isNaN(numeric)) {
    const symbol =
      !currency || currency.toUpperCase() === "USD" ? "$" : `${currency.toUpperCase()} `;
    return `${symbol}${numeric.toFixed(Number.isInteger(numeric) ? 0 : 2)}`;
  }

  return String(price);
}

interface FeaturedProductCardProps {
  item: HomeFeaturedProductItem;
  index: number;
  prefersReducedMotion: boolean;
}

export default function FeaturedProductCard({
  item,
  index,
  prefersReducedMotion,
}: FeaturedProductCardProps) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const rotateX = useTransform(smoothY, [-1, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const imageRotateX = useTransform(smoothY, [-1, 1], [-3.5, 3.5]);
  const imageRotateY = useTransform(smoothX, [-1, 1], [-5, 5]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(x);
    rawY.set(y);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const bgGradient = cardBackgrounds[index % cardBackgrounds.length];
  const dots = colorDots[index % colorDots.length];
  const imageUrl =
    item.primary_image?.url || fallbackImages[index % fallbackImages.length];
  const formattedPrice = formatStartingPrice(item.starting_price, item.currency);
  const categoryLabel = item.category?.name || "FEATURED COLLECTION";

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              perspective: 1200,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative flex min-w-[300px] flex-1 snap-start flex-col overflow-hidden rounded-t-full border border-[var(--border)] bg-[var(--surface)] shadow-[0_12px_30px_rgba(0,0,0,0.04)] transition-shadow duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] sm:min-w-[340px] lg:min-w-[calc(25%-18px)]"
    >
      {/* Product Image Stage */}
      <div
        className={`relative flex h-[380px] w-full flex-col justify-between overflow-hidden rounded-t-[220px] bg-gradient-to-b ${bgGradient} p-6 pt-12`}
      >
        <div className="z-10 flex items-center justify-between px-6 pt-4">
          <span className="font-serif text-xs italic tracking-wider text-[var(--primary)]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--secondary)]">
            {item.product_code}
          </span>
        </div>

        {/* Motion Product Image */}
        <div className="relative my-auto flex h-[210px] w-full items-center justify-center">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: imageRotateX,
                    rotateY: imageRotateY,
                    transformStyle: "preserve-3d",
                  }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [-6, 6, -6],
                    x: [-4, 4, -4],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="relative h-full w-full"
          >
            <Image
              src={imageUrl}
              alt={item.name}
              fill
              unoptimized
              priority={index === 0}
              className="object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.12)]"
            />
          </motion.div>
        </div>

        {/* Bottom Image Bar */}
        <div className="z-10 flex items-center justify-between border-t border-[var(--border)]/30 px-6 pb-2 pt-3 text-[11px] uppercase tracking-[0.15em] text-[var(--secondary)]">
          <span>FEATURED</span>

          <Link
            href={`/products/${item.slug}`}
            className="flex items-center gap-1 font-medium transition-colors hover:text-[var(--primary)]"
          >
            Discover ↗
          </Link>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col justify-between bg-[var(--surface)] p-7">
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--secondary)]">
            {categoryLabel}
          </div>

          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-3xl font-normal tracking-tight text-[var(--primary)]">
              {item.name}
            </h3>

            {formattedPrice && (
              <span className="pt-1 font-serif text-xl font-normal text-[var(--primary)]">
                {formattedPrice}
              </span>
            )}
          </div>

          {item.short_description && (
            <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[var(--secondary)]">
              {item.short_description}
            </p>
          )}
        </div>

        {/* Swatches & Detail Link */}
        <div className="mt-8 flex items-center justify-between border-t border-[var(--border)] pt-5">
          <div className="flex items-center gap-2">
            {dots.map((dotColor, dIdx) => (
              <span
                key={dIdx}
                className="h-2.5 w-2.5 rounded-full border border-black/10 shadow-sm"
                style={{ backgroundColor: dotColor }}
              />
            ))}
          </div>

          <Link
            href={`/products/${item.slug}`}
            aria-label={`View ${item.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-transparent text-[var(--primary)] transition-all duration-300 hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
          >
            +
          </Link>
        </div>
      </div>
    </motion.div>
  );
}