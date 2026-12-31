"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  Factory,
  Handshake,
  House,
  Layers3,
  PackageCheck,
  Palette,
  PencilRuler,
  ShieldCheck,
} from "lucide-react";

const sections = [
  { id: "hero", label: "Hero", Icon: House },
  { id: "collection", label: "Our Collection", Icon: Layers3 },
  { id: "trust", label: "Trust", Icon: ShieldCheck },
  { id: "customization", label: "Customization", Icon: Palette },
  { id: "engineering", label: "Product Engineering", Icon: PencilRuler },
  { id: "manufacturing", label: "Manufacturing", Icon: Factory },
  { id: "quality-control", label: "Quality Control", Icon: PackageCheck },
  { id: "partnership", label: "Partnership", Icon: Handshake },
];

export default function HomeSectionGuide() {
  const [active, setActive] = useState(sections[0].id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observers = sections.map((section) => {
      const element = document.getElementById(section.id);
      if (!element) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(section.id);
        },
        { rootMargin: "-35% 0px -55%", threshold: 0 },
      );
      observer.observe(element);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  const activeIndex = Math.max(
    0,
    sections.findIndex((section) => section.id === active),
  );
  const current = sections[activeIndex];
  const selectSection = (id: string) => {
    setActive(id);
    setOpen(false);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Homepage sections"
      className="fixed top-[89px] right-[clamp(12px,3vw,54px)] z-40 max-w-[calc(100vw-24px)]"
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="group relative flex max-w-full cursor-pointer items-center gap-2.5 rounded-full border border-[#4b0b15] bg-[#570e1c] bg-[linear-gradient(135deg,#b65a4830,#36041170),url('/reviews/burgundy-leather.webp')] bg-center bg-size-[435px] py-[5px] pr-[15px] pl-[7px] text-[#ffe4ad] shadow-[inset_0_2px_3px_#ffcc9970,inset_0_-3px_4px_#200007b3,0_2px_#370811,0_4px_#cfa365,0_9px_20px_-5px_#43102259] before:pointer-events-none before:absolute before:inset-1 before:rounded-full before:border before:border-dashed before:border-[#edc582c9] before:shadow-[inset_0_0_3px_#22001090] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#b38340] motion-safe:transition-transform motion-safe:duration-250 motion-safe:hover:[transform:perspective(500px)_rotateX(6deg)_translateY(-2px)] motion-safe:active:translate-y-0.5 lg:gap-[11px] lg:py-2 lg:pr-[17px] lg:pl-[9px]"
      >
        <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-[#3106109c] [font:italic_15px_Georgia] tabular-nums lg:size-[38px] lg:text-[17px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            fill="none"
            strokeWidth="2.5"
            className="absolute inset-0 size-full -rotate-90"
          >
            <circle cx="20" cy="20" r="18" stroke="#f6d59b40" />
            <circle
              cx="20"
              cy="20"
              r="18"
              pathLength={sections.length}
              stroke="#ffda8a"
              strokeLinecap="round"
              strokeDasharray={sections.length}
              strokeDashoffset={sections.length - activeIndex - 1}
              className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-550 motion-safe:ease-[cubic-bezier(.23,1,.32,1)]"
            />
          </svg>
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
        <strong className="text-sm leading-[1.2] font-medium text-[#fff5da] [text-shadow:0_1px_2px_#240009]">
          {current.label}
        </strong>
        <span
          aria-hidden="true"
          className="grid size-6 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#ffefbb,#c68c3b_50%,#ffdfa2)] pr-[3px] [font:14px_Georgia] tracking-[-3px] text-[#641123] shadow-[inset_0_0_0_2px_#f4d08d,inset_0_0_0_3px_#995f27,0_2px_3px_#22000a] [text-shadow:0_1px_#fff1c0] lg:size-7 lg:pr-1 lg:text-base lg:tracking-[-4px]"
        >
          CC
        </span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="shrink-0 motion-safe:transition-transform motion-safe:duration-250 group-aria-expanded:rotate-180"
        />
      </button>
      {open && (
        <div className="absolute top-full right-0 mt-3 max-h-[calc(100dvh-170px)] w-[min(250px,90vw)] overflow-y-auto overscroll-contain rounded-[20px] border border-[#dac398] bg-[linear-gradient(140deg,#fffdf7,#f8efdf)] p-2 shadow-[0_3px_#c5a16a,0_14px_30px_#2b080f33]">
          {sections.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={active === id ? "location" : undefined}
              onClick={() => selectSection(id)}
              className="group flex min-h-[46px] w-full cursor-pointer items-center gap-3 rounded-[13px] px-3.5 py-2.5 text-left text-sm text-[#541226] transition-colors hover:bg-[#f0e3cc] focus-visible:outline-2 focus-visible:outline-[#b38340] aria-[current=location]:bg-[#601328] aria-[current=location]:text-[#fff9e9] aria-[current=location]:after:ml-auto aria-[current=location]:after:size-1.5 aria-[current=location]:after:rounded-full aria-[current=location]:after:bg-[#fbd897]"
            >
              <Icon
                aria-hidden="true"
                size={18}
                strokeWidth={1.6}
                className="shrink-0 text-[#935d30] group-aria-[current=location]:text-[#ffda92]"
              />
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
