"use client";

import type { RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import type { ManufacturingCopy } from "../../types/manufacturing.types";
import ManufacturingSurface from "../shared/ManufacturingSurface";
import type { CategoryCatalogItem } from "./category-catalog.helpers";

interface CategoryDetailDrawerProps {
  copy: ManufacturingCopy;
  focus: CategoryCatalogItem | null;
  detailRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
}

export default function CategoryDetailDrawer({
  copy,
  focus,
  detailRef,
  onClose,
}: CategoryDetailDrawerProps) {
  const p = copy.photos;

  return (
    <div ref={detailRef} className="scroll-mt-24">
      {focus && (
        <ManufacturingSurface className="mt-12 p-7 sm:p-9">
          <div className="grid items-center gap-9 md:grid-cols-2">
            <div className="relative flex h-80 items-center justify-center rounded-[30px] bg-gradient-to-br from-[#f7f1e4] to-[#e2d5bb]">
              {focus.hasMedia ? (
                <Image
                  src={focus.src}
                  alt={focus.name}
                  fill
                  unoptimized={focus.kind === "local"}
                  sizes="(max-width:768px) 85vw,40vw"
                  className="object-contain p-7 drop-shadow-[10px_20px_15px_#0004]"
                />
              ) : (
                <Images className="size-14 text-muted-foreground" strokeWidth={1.25} />
              )}
            </div>
            <div>
              <p className="text-sm tracking-wide text-accent">{p.photos}</p>
              <h3 className="mt-4 break-words font-serif text-4xl">{focus.name}</h3>
              <p className="mt-5 text-base leading-8 text-secondary">
                {focus.description ?? p.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="#manufacturing-inquiry" className={buttonVariants()}>
                  {p.request}
                </Link>
                <Button variant="outline" onClick={onClose}>
                  {p.close}
                </Button>
              </div>
            </div>
          </div>
        </ManufacturingSurface>
      )}
    </div>
  );
}