"use client";
import { Hand, Pause, Play } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import type { CopyProps, MaterialId } from "../types/oem-odm.types";
import { studio } from "./renderModel";

export default function StudioModel({
  copy,
  color,
  material,
  children,
}: CopyProps & {
  color?: string;
  material?: MaterialId;
  children?: React.ReactNode;
}) {
  const c = copy.hero;
  return (
    <div
      ref={studio}
      className="studio-model"
      data-model={color ? "rose" : "unicorn"}
      data-color={color}
      data-finish={material}
    >
      <div className="studio-stage">
        <span aria-hidden>360°</span>
        <canvas
          width={512}
          height={512}
          tabIndex={0}
          role="img"
          aria-label={c.drag}
        >
          {c.fallback}
        </canvas>
      </div>
      {children}
      <div className="studio-caption">
        <p className="text-xs uppercase tracking-widest text-[#edc58c]">
          {c.concept}
        </p>
        <h3 className="mt-2 font-serif text-2xl">{c.visualTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-[#f5dede]">
          {c.visualDescription}
        </p>
        <div className="mt-3 flex items-center gap-2 text-xs">
          <Hand size={16} />
          {c.drag}
          <Button
            size="icon"
            variant="ghost"
            data-rotation=""
            data-play={c.play}
            data-pause={c.pause}
            aria-label={c.pause}
            className="ml-auto rounded-full border border-[#d5ac74] text-white hover:bg-white/15"
          >
            <Pause />
            <Play />
          </Button>
        </div>
      </div>
    </div>
  );
}
