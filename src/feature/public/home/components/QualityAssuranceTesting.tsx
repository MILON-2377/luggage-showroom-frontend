"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/src/providers";

const leatherCard =
  'relative isolate overflow-hidden rounded-[24px] border border-[#d9b46e]/55 text-[#fff3d6] shadow-[0_18px_35px_#3a101b33,0_4px_0_#b9874b,inset_0_1px_0_#fff0bd55] transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_24px_42px_#3a101b40,0_5px_0_#b9874b,inset_0_1px_0_#fff0bd66] motion-reduce:transform-none motion-reduce:transition-none before:pointer-events-none before:absolute before:inset-2 before:z-0 before:rounded-[20px] before:border before:border-dashed before:border-[#f6d795]/35 before:content-[""]';

const leatherPalettes = [
  "bg-[linear-gradient(135deg,#7b2135_0%,#3b0d1b_55%,#8e3040_100%),url(/textures/leather-burgundy.webp)] bg-cover bg-center bg-blend-color",
  "bg-[linear-gradient(135deg,#8a5b2f_0%,#3f211b_52%,#b57b3f_100%),url(/textures/leather-burgundy.webp)] bg-cover bg-center bg-blend-color",
  "bg-[linear-gradient(135deg,#26353a_0%,#121c22_52%,#3d5960_100%),url(/textures/leather-burgundy.webp)] bg-cover bg-center bg-blend-color",
  "bg-[linear-gradient(135deg,#9b321b_0%,#451517_52%,#c46032_100%),url(/textures/leather-burgundy.webp)] bg-cover bg-center bg-blend-color",
];
const metricLightStyles = [false, true, false, true];
const leatherOffsets = [
  "lg:-rotate-1 lg:translate-x-2",
  "lg:rotate-1 lg:-translate-x-1",
  "lg:-rotate-1 lg:translate-x-3",
  "lg:rotate-1 lg:-translate-x-2",
];
function QualitySkeleton() {
  return (
    <section
      aria-label="Loading quality control"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl animate-pulse px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <div className="h-3 w-44 rounded-full bg-[#eadfca]" />
            <div className="mt-5 h-14 max-w-xl rounded-2xl bg-[#eee7d8]" />
          </div>
          <div className="space-y-3 lg:justify-self-end lg:max-w-md">
            <div className="h-4 rounded-full bg-[#eee7d8]" />
            <div className="h-4 w-10/12 rounded-full bg-[#eee7d8]" />
            <div className="h-3 w-8/12 rounded-full bg-[#eadfca]" />
          </div>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-32 rounded-[24px] border border-[#e5dcc9] bg-[#f7f4ec] p-6"
            >
              <div className="h-8 w-20 rounded-lg bg-[#ece5d6]" />
              <div className="mt-5 h-3 w-32 rounded-full bg-[#ece5d6]" />
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-24 rounded-[22px] border border-[#e5dcc9] bg-[#f7f4ec] p-5"
              />
            ))}
          </div>
          <div className="h-[450px] rounded-[28px] border border-[#e5dcc9] bg-[#f7f4ec] p-6" />
        </div>
      </div>
    </section>
  );
}

export default function QualityAssuranceTesting() {
  const { t } = useLanguage();
  const data = t.qa;
  const [activeTab, setActiveTab] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const currentTab = data.tabs[activeTab] || data.tabs[0];

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  if (isLoading) return <QualitySkeleton />;

  return (
    <section
      id="quality-control"
      className="scroll-mt-24 bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#966d3e]">
              <span className="h-px w-8 bg-[#b7935b]" />
              {data.eyebrow}
            </span>
            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-[0.98] tracking-[-0.03em] text-[#24151b] md:text-6xl">
              {data.title}
            </h2>
          </div>
          <div className="lg:justify-self-end lg:max-w-xl">
            <p className="text-sm leading-7 text-secondary md:text-base">
              {data.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#946e42]">
              <span className="grid size-5 place-items-center rounded-full border border-[#caa66f] bg-[#f8e5bb] text-[10px]">
                ✦
              </span>
              {data.interactiveHint}
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {data.stats.map((stat, idx) => (
            <article
              key={idx}
              className={`${leatherCard} ${metricLightStyles[idx] ? "border-[#cdb17a] bg-[linear-gradient(145deg,#fff8e8,#ead8b3)] !text-[#47221f] shadow-[0_18px_35px_#8d6b3b25,0_4px_0_#b9874b,inset_0_1px_0_#fffdf0]" : leatherPalettes[idx]} min-h-32 p-5 sm:p-6`}
            >
              <span className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full border border-[#f4d99a]/20" />
              <span className="pointer-events-none absolute inset-x-6 bottom-4 h-px bg-gradient-to-r from-[#edc77f] via-[#8f543f] to-transparent opacity-70" />
              <div
                className={`relative font-serif text-3xl font-bold tracking-tight md:text-4xl ${metricLightStyles[idx] ? "text-[#54241f]" : "text-[#ffe8b1]"}`}
              >
                {stat.value}
              </div>
              <div
                className={`relative mt-3 max-w-[15rem] text-[10px] font-bold uppercase leading-4 tracking-[0.16em] ${metricLightStyles[idx] ? "text-[#76553d]" : "text-[#f7d9a5]/80"}`}
              >
                {stat.label}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch">
          <div className="flex flex-col gap-3">
            {data.tabs.map((tab, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(index)}
                  className={`${leatherCard} ${leatherPalettes[index]} ${leatherOffsets[index]} group flex min-h-[142px] w-full items-center gap-5 rounded-[24px] border p-5 text-left transition-[transform,box-shadow] duration-500 hover:translate-x-0 hover:rotate-0 hover:scale-[1.02] hover:-translate-y-1 sm:p-6 motion-reduce:transform-none motion-reduce:transition-none`}
                >
                  <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-2 border-[#7a3b2d] bg-[radial-gradient(circle_at_35%_28%,#fff5c8,#e8b85f_58%,#9b5b2a)] font-serif text-xl italic text-[#5d1b23] shadow-[0_3px_0_#6b351f,inset_0_1px_0_#fff9d8] sm:size-[68px] sm:text-2xl">
                    0{index + 1}
                  </span>
                  <span className="relative z-10 min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#f4cb86]">
                      Stage 0{index + 1}
                    </span>
                    <span className="mt-2 block font-serif text-2xl leading-tight text-[#fff0cc] sm:text-3xl">
                      {tab.title}
                    </span>
                    <span className="mt-2 block max-w-xl text-sm leading-6 text-[#fff0d0]/80">
                      {tab.subtitle}
                    </span>
                  </span>
                  <span
                    className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-[#f5d79d]/70 bg-[#f5d79d]/15 text-lg text-[#ffe9b9] transition-transform duration-300 ${isActive ? "rotate-90" : "group-hover:translate-x-1"}`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className={`${leatherCard} bg-[#2b1b20] min-h-[460px] p-5 sm:p-7`}
          >
            <span className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border border-[#f4d99a]/15" />
            <div className="relative flex flex-wrap items-start justify-between gap-4 border-b border-[#f4d99a]/25 pb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f4cb86]">
                  Stage 0{activeTab + 1} protocol
                </span>
                <h3 className="mt-2 font-serif text-2xl text-[#fff0ce]">
                  {currentTab.title}
                </h3>
              </div>
              <span className="rounded-full border border-[#f4d99a]/40 bg-[#fff0c0]/10 px-3 py-1.5 text-[10px] font-semibold text-[#ffe4ae]">
                {currentTab.benchmark}
              </span>
            </div>
            <div className="relative mt-6 overflow-hidden rounded-[20px] border border-[#f6d795]/30 bg-[#21151b] shadow-[inset_0_0_0_1px_#fff1c526]">
              <div className="relative h-56 sm:h-64">
                <Image
                  src={currentTab.image}
                  alt={currentTab.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b0b12]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-xs font-medium text-[#fff0d0]">
                  <span className="font-bold text-[#f4cb86]">Focus · </span>
                  {currentTab.subtitle}
                </div>
              </div>
            </div>
            <p className="relative mt-5 text-sm leading-7 text-[#f4e0bf]/75">
              {currentTab.description}
            </p>
            <div className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {currentTab.metrics.map((metric, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-[#f4d99a]/20 bg-[#fff0c0]/10 p-3 text-center"
                >
                  <div className="text-[10px] uppercase tracking-[0.08em] text-[#f4d9a8]/70">
                    {metric.label}
                  </div>
                  <div className="mt-2 text-sm font-bold text-[#ffe8b1]">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[24px] border border-[#d9b46e]/60 bg-[linear-gradient(110deg,#5d1727,#2b1118_60%,#6e1b2b)] p-7 text-[#fff0cf] shadow-[0_16px_30px_#3a101b20,0_4px_0_#b9874b] md:flex-row md:items-center md:p-9">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f3cb87]">
              Wholesale assurance
            </span>
            <h3 className="mt-2 font-serif text-2xl text-[#fff0cf] md:text-3xl">
              {data.ctaTitle}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#f5dfbc]/75">
              {data.ctaDescription}
            </p>
          </div>
          <Link
            href="/contact-factory"
            className="inline-flex shrink-0 items-center gap-3 rounded-full border border-[#f4d99a]/60 bg-[#f4d99a] px-6 py-3 text-sm font-bold text-[#3f1620] shadow-[0_4px_0_#b9874b] transition hover:-translate-y-0.5 hover:bg-[#ffe9b6] motion-reduce:transform-none"
          >
            {data.ctaButton}
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
