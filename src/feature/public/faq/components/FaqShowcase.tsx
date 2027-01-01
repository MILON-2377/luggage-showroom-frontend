import type { ReactNode } from "react";
import { Hand, Pause, Play, Sparkle } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { studio } from "../../oem-odm/components/renderModel";
import type { CopyProps } from "../../oem-odm/types/oem-odm.types";
import "./faq-showcase.css";

export default function FaqShowcase({
  copy,
  children,
}: CopyProps & { children: ReactNode }) {
  const { drag, play, pause, fallback } = copy.hero;
  return (
    <div className="faq-showcase">
      <svg aria-hidden="true" className="faq-stitches">
        <rect width="100%" height="100%" rx="23" fill="none" stroke="#e3b360" strokeWidth="2" strokeDasharray="9 6" strokeLinecap="round" />
      </svg>
      <div className="faq-orbit" ref={studio} data-model="unicorn">
        <div className="faq-turntable">
          <div className="faq-ring" aria-hidden="true">
            <Sparkle size={22} fill="currentColor" />
            <Sparkle size={14} fill="currentColor" />
          </div>
          <canvas
            width={512}
            height={512}
            tabIndex={0}
            role="img"
            aria-label={drag}
          >
            {fallback}
          </canvas>
        </div>
        <div className="faq-rotation">
          <span className="font-serif text-xl italic text-[#ffda92]">360°</span>
          <Hand size={16} aria-hidden="true" />
          {drag}
          <Button
            variant="ghost"
            size="icon"
            data-rotation=""
            data-play={play}
            data-pause={pause}
            aria-label={pause}
            className="shrink-0 rounded-full border border-[#e5c383] text-white hover:bg-white/15"
          >
            <Pause />
            <Play />
          </Button>
        </div>
      </div>
      {children}
    </div>
  );
}
