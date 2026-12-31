"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Hero" },
  { id: "collection", label: "Our Collection" },
  { id: "trust", label: "Trust" },
  { id: "customization", label: "Customization" },
  { id: "engineering", label: "Product Engineering" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "quality-control", label: "Quality Control" },
  { id: "partnership", label: "Partnership" },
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
      className="fixed right-5 top-20 z-[60] sm:right-7 sm:top-24"
    >
      {open && (
        <div className="absolute left-1/2 top-full mt-3 w-56 -translate-x-1/2 rounded-[18px] border border-[#d8b477]/70 bg-[#fff8e9] p-2 shadow-[0_18px_35px_#3b1b2033]">
          {sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              onClick={() => selectSection(section.id)}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[10px] font-bold uppercase tracking-[0.08em] transition ${active === section.id ? "bg-[#74172c] text-[#ffe8af]" : "text-[#6d3b35] hover:bg-[#f0dfc2]"}`}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{section.label}</span>
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="group flex min-w-[218px] items-center gap-3 rounded-full border border-[#e5bd74]/80 bg-[linear-gradient(135deg,#7b1c31,#3c0e1b_65%,#6e1a2c)] px-3 py-2 text-[#fff0c9] shadow-[0_8px_0_#45131d,0_14px_25px_#35101944,inset_0_1px_0_#fff2ba66] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none"
      >
        <span className="rounded-full border border-[#f3d18e]/70 bg-[#541323] px-2 py-1 font-serif text-xs italic text-[#ffe5a8]">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(sections.length).padStart(2, "0")}
        </span>
        <span className="flex-1 text-left text-[10px] font-bold uppercase tracking-[0.08em] text-[#fff3d2]">
          {current.label}
        </span>
        <span
          className={`grid size-6 place-items-center rounded-full border border-[#f3d18e]/55 text-sm transition-transform duration-300 group-hover:translate-y-0.5 ${open ? "rotate-180" : ""}`}
        >
          ⌄
        </span>
      </button>
    </nav>
  );
}
