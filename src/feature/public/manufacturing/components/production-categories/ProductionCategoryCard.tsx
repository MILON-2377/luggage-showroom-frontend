// src/feature/public/manufacturing/components/production-categories/ProductionCategoryCard.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { PackageOpen } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import type { ProductPhoto } from "../../types/manufacturing.types";
import ManufacturingSurface from "../shared/ManufacturingSurface";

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
        "work-arch group flex flex-col overflow-hidden",
        selected && "ring-2 ring-accent/60",
      )}
    >
      <div className="work-photo">
        {hasImage ? (
          <Image
            src={photo.src}
            alt={photo.name}
            fill
            unoptimized={photo.kind === "local"}
            sizes="(max-width:640px) 90vw,(max-width:1024px) 45vw,30vw"
            onError={() => setFailedSrc(photo.src)}
            className="work-product"
          />
        ) : (
          <div role="status" className="work-empty">
            <PackageOpen size={56} strokeWidth={1.15} aria-hidden="true" />
            {unavailable}
          </div>
        )}
      </div>
      <div className="work-caption">
        <p className="text-xs tracking-wide text-accent">{label}</p>
        <h3 className="mt-3 break-words font-serif text-2xl">{photo.name}</h3>
        <div className="mt-auto pt-5">
          <Button
            variant={selected ? "default" : "outline"}
            className="w-full transition-[background-color,color,box-shadow] duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_7px_18px_-10px_#0008]"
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
