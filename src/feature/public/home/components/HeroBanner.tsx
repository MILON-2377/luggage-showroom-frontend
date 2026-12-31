"use client";

import { useState } from "react";
import { studio } from "../../oem-odm/components/renderModel";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ArrowDown, Pause, Play } from "lucide-react";
import { Button } from "@/src/components/ui/button";
const heroSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--hero-serif",
});
const heroSans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--hero-sans",
});

const FINISHES = [
  { name: "Explorer", color: "#cc511a" },
  { name: "Oxblood", color: "#6f2636" },
  { name: "Cognac", color: "#ae7445" },
  { name: "Obsidian", color: "#242726" },
  { name: "Limestone", color: "#c9bca0" },
];

export default function HeroBanner() {
  const [selectedFinish, setSelectedFinish] = useState(FINISHES[0]);

  return (
    <section
      className={`${heroSerif.variable} ${heroSans.variable} relative grid min-h-[690px] grid-cols-[46%_54%] overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,#58313c_0%,#2c1b22_48%,#20171b_90%)] px-[5%] pb-[65px] text-[#f2e8d9] [font-family:var(--hero-sans),sans-serif] max-[1000px]:min-h-[670px] max-[700px]:min-h-0 max-[700px]:grid-cols-1 max-[700px]:px-[6%] max-[700px]:pb-[84px]`}
    >
      <div className="relative z-2 self-center pt-8 max-[700px]:text-center">
        <div className="flex items-center gap-[10px] max-[700px]:justify-center text-[9px] tracking-[2.5px] text-[#d7b69d]">
          <span
            aria-hidden="true"
            className="size-[6px] rounded-full bg-[#c49a75]"
          />
          SCULPTED TO BE REMEMBERED
        </div>
        <h1 className="mt-12 mb-[22px] text-[clamp(62px,8.3vw,122px)] leading-[0.86] font-normal tracking-[-4px] [font-family:var(--hero-serif),serif] max-[700px]:mt-[35px] max-[700px]:text-[clamp(56px,16vw,88px)] max-[700px]:tracking-[-2px]">
          The art
          <br />
          of <em className="font-normal text-[#d6b69b]">carrying.</em>
        </h1>
      </div>

      <div
        ref={studio}
        data-model="explorer"
        data-color={selectedFinish.color}
        className="relative isolate min-w-0 max-[700px]:h-[clamp(350px,50svh,460px)]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[12%] bottom-[6%] rounded-[50%] border border-[#bb8c6c27]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[71%] h-[12%] w-[64%] max-w-[460px] -translate-x-1/2 rounded-[50%] border-2 border-[#eed0a4] bg-[radial-gradient(ellipse,#3c2530_0%,#856c69_46%,#ad9490)] shadow-[0_12px_0_#60494b,0_21px_25px_#14091199] max-[700px]:top-[67%]"
        />
        <canvas
          width={640}
          height={640}
          tabIndex={0}
          aria-label="Explorer pencil case. Drag or use the arrow keys to rotate the 3D model."
          className="absolute left-1/2 top-[44%] aspect-square h-[76%] max-w-none -translate-x-1/2 -translate-y-1/2 touch-pan-y cursor-grab opacity-0 transition-opacity active:cursor-grabbing max-[700px]:top-[40%] max-[700px]:h-[70%]"
        />
        <div className="absolute right-0 bottom-0 left-[12%] z-3 flex items-end justify-between gap-5 max-[1000px]:left-0 max-[700px]:bottom-0 max-[380px]:gap-2">
          <div>
            <span className="text-[10px] tracking-[1.8px] text-[#bda395]">
              ZIPPER FINISH
            </span>
            <div className="my-2 flex gap-3">
              {FINISHES.map((finish) => (
                <Button
                  key={finish.name}
                  variant="ghost"
                  size="icon"
                  aria-label={`${finish.name} finish`}
                  aria-pressed={selectedFinish.name === finish.name}
                  onClick={() => setSelectedFinish(finish)}
                  style={{ backgroundColor: finish.color }}
                  className={`relative size-[20px] rounded-full border border-white/20 p-0 ${selectedFinish.name === finish.name ? "after:absolute after:-inset-[5px] after:rounded-full after:border after:border-[#c7a98a] after:content-['']" : ""}`}
                />
              ))}
            </div>
            <span className="text-[10px] text-[#c6aa9b]">
              {selectedFinish.name} / Champagne hardware
            </span>
          </div>
          <Button
            variant="ghost"
            data-rotation=""
            data-pause="Pause rotation"
            data-play="Start rotation"
            className="group h-auto shrink-0 gap-1 rounded-none border-0 bg-transparent px-0 py-[10px] text-[11px] font-normal text-[#e4d1c2] hover:bg-transparent hover:text-white max-[380px]:text-[9px]"
          >
            <Pause
              className="size-3 group-aria-pressed:hidden"
              aria-hidden="true"
            />
            <Play
              className="hidden size-3 group-aria-pressed:block"
              aria-hidden="true"
            />
            Auto rotation <span className="group-aria-pressed:hidden">on</span>
            <span className="hidden group-aria-pressed:inline">off</span>
            <span className="ml-2.5 text-[#c39c7e]">360°</span>
          </Button>
        </div>
      </div>
      <a
        href="#collection"
        aria-label="Scroll to products"
        className="group absolute bottom-4 left-1/2 z-10 flex size-14 -translate-x-1/2 items-center justify-center rounded-full border border-[#e6be86]/50 bg-[#2a141d]/60 text-[#ffe5bc] shadow-[0_0_24px_#dca96626] transition-colors hover:border-[#ffdfac] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffdfac] before:absolute before:right-full before:mr-3 before:h-px before:w-20 before:bg-linear-to-l before:from-[#dcb584] before:to-transparent after:absolute after:left-full after:ml-3 after:h-px after:w-20 after:bg-linear-to-r after:from-[#dcb584] after:to-transparent"
      >
        <span
          aria-hidden="true"
          className="absolute inset-1 rounded-full border border-[#edc896]/40 motion-safe:animate-ping motion-safe:[animation-duration:2.8s]"
        />
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-full bg-linear-to-br from-[#ffe2ad] via-[#d9ad78] to-[#b57843] text-[#391821] shadow-[inset_0_1px_2px_#fff9,0_3px_0_#77431d]"
        >
          <ArrowDown
            className="motion-safe:animate-bounce motion-safe:[animation-duration:1.8s]"
            size={21}
          />
        </span>
      </a>
    </section>
  );
}
