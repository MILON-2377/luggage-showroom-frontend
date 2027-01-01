// src/feature/public/manufacturing/components/production-categories/ProductionCategoryCard.tsx
"use client";

import Image from "next/image";
import { useState } from "react";

import { Box } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import type { ProductPhoto } from "../../types/manufacturing.types";
import ManufacturingSurface from "../shared/ManufacturingSurface";

export const cardFrame =
  "relative flex flex-col overflow-hidden rounded-t-full! rounded-b-none! border border-[#e5e2da]! bg-white bg-none! shadow-none!";
export const cardMedia =
  "relative aspect-[15/19] w-full overflow-hidden bg-[#fbfaf7]";
export const cardBody =
  "flex min-h-[162px] flex-1 flex-col gap-2 bg-white p-5 wrap-anywhere";

export default function ProductionCategoryCard({
  photo,
  label,
  action,
  selected,
  onSelect,
  unavailable,
}: {
  photo: ProductPhoto;
  label: string;
  action: string;
  selected: boolean;
  onSelect: () => void;
  unavailable: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const hasImage = Boolean(photo.src.trim()) && failedSrc !== photo.src;

  return (
    <ManufacturingSurface
      className={cn(
        "group",
        cardFrame,
        selected && "outline-2 outline-accent/60",
      )}
    >
      <div className={cardMedia}>
        {hasImage ? (
          <Image
            src={photo.src}
            alt={photo.name}
            fill
            unoptimized={photo.kind === "local"}
            sizes="(max-width:559px) 92vw, (max-width:799px) 46vw, (max-width:1023px) 31vw, 302px"
            onError={() => setFailedSrc(photo.src)}
            className="select-none object-contain p-5 pt-12 transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center text-secondary"
          >
            <Box
              className="size-16 text-accent/50"
              strokeWidth={1}
              aria-hidden="true"
            />
            <span className="sr-only">{unavailable}</span>
          </div>
        )}
      </div>
      <div className={cardBody}>
        <p className="text-xs tracking-wide text-accent">{label}</p>
        <h3 className="break-words font-serif text-xl leading-tight">
          {photo.name}
        </h3>
        <div className="mt-auto">
          <Button
            variant={selected ? "default" : "outline"}
            className="h-10 w-full transition-[background-color,color,box-shadow] duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_7px_18px_-10px_#0008]"
            aria-pressed={selected}
            onClick={onSelect}
          >
            {action}
          </Button>
        </div>
      </div>
    </ManufacturingSurface>
  );
}
