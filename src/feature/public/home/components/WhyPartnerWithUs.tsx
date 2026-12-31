"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/src/providers";

const benefitIcons = [
  <svg
    key="factory"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-7h6v7" />
    <path d="M9 10h.01M15 10h.01" />
  </svg>,
  <svg
    key="factory"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M12 3 3 8l9 5 9-5-9-5Z" />
    <path d="M3 8v9l9 5 9-5V8M12 13v9" />
  </svg>,
  <svg
    key="factory"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    <circle cx="12" cy="12" r="9" />
  </svg>,
  <svg
    key="factory"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
  <svg
    key="factory"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M3 7h18v13H3zM7 7V4h10v3M7 12h10M7 16h6" />
  </svg>,
];

const benefitCardStyles = [
  "bg-[linear-gradient(135deg,#741c30,#350d18_58%,#8c3041),url('/textures/leather-burgundy.webp')]",
  "bg-[linear-gradient(135deg,#986532,#432416_58%,#b57b3f),url('/textures/leather-burgundy.webp')]",
  "bg-[linear-gradient(135deg,#32454a,#101c22_58%,#48666b),url('/textures/leather-burgundy.webp')]",
  "bg-[linear-gradient(135deg,#8d321f,#401519_58%,#ba5b32),url('/textures/leather-burgundy.webp')]",
  "bg-[linear-gradient(135deg,#51304a,#24152b_58%,#73536c),url('/textures/leather-burgundy.webp')]",
];
const partnerImages = [
  {
    src: "/manufacturing-atelier/story/materials.webp",
    alt: "Factory production environment",
    label: "Manufacturing",
  },
  {
    src: "/manufacturing-atelier/story/stitching.webp",
    alt: "Luggage product details and samples",
    label: "Product Development",
  },
  {
    src: "/manufacturing-atelier/story/team.webp",
    alt: "Manufacturing and business team",
    label: "People & Partnership",
  },
];

export default function WhyPartnerWithUs() {
  const { t } = useLanguage();
  const data = t.whyPartner;

  return (
    <section
      id="partnership"
      className="scroll-mt-24 overflow-hidden bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Heading */}
        <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              {data.eyebrow}
            </span>

            <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight text-primary md:text-5xl">
              {data.title}
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-8 text-secondary md:justify-self-end md:text-base">
            {data.description}
          </p>
        </div>

        {/* Factory, product and team photography */}
        <div className="grid min-h-[620px] grid-cols-1 gap-4 md:h-[560px] md:min-h-0 md:grid-cols-[1.12fr_0.88fr] md:grid-rows-2">
          {partnerImages.map((item, index) => (
            <div
              key={item.src}
              className={`group relative overflow-hidden rounded-[26px] border border-[#d7b47a]/60 bg-surface shadow-[0_14px_28px_#3b1c1720] transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_22px_38px_#3b1c1730] ${
                index === 0 ? "md:row-span-2" : ""
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 rounded-full border border-white/45 bg-black/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm md:left-7 md:top-7">
                0{index + 1}
              </span>
              \n\n{" "}
              <span className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.2em] text-white md:bottom-7 md:left-7">
                {data.photoLabels[index]}
              </span>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                {data.benefitsEyebrow}
              </span>

              <h3 className="mt-3 text-2xl font-semibold text-primary md:text-3xl">
                {data.benefitsTitle}
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-secondary">
              {data.benefitsDescription}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.benefits.map((benefit, index) => (
              <article
                key={benefit.number}
                className={`group relative isolate flex min-h-[350px] cursor-pointer flex-col overflow-hidden rounded-[28px] border border-[#e7c47d]/55 bg-blend-overlay p-6 text-[#fff0cf] shadow-[0_18px_32px_#32121d30,0_5px_0_#9b6b3c,inset_0_1px_0_#fff1bd55] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:rotate-[1deg] hover:scale-[1.02] hover:shadow-[0_28px_48px_#32121d45,0_7px_0_#9b6b3c,inset_0_1px_0_#fff1bd70] motion-reduce:transform-none motion-reduce:transition-none md:p-7 ${benefitCardStyles[index]}`}
              >
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.24em] text-[#f5cf8b]">
                    {benefit.number}
                  </span>

                  <div className="grid size-11 place-items-center rounded-full border border-[#f6d58d]/60 bg-[#f5d58d]/15 text-[#ffe8ae] shadow-[inset_0_1px_0_#fff5c788] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                    {benefitIcons[index]}
                  </div>
                </div>

                <h4 className="relative z-10 mt-8 font-serif text-2xl text-[#fff0cf]">
                  {benefit.title}
                </h4>

                <p className="relative z-10 mt-3 text-sm leading-7 text-[#f9e4c2]/75">
                  {benefit.description}
                </p>

                <div className="relative z-10 mt-auto border-t border-[#f6d58d]/30 pt-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5cf8b]">
                    {data.evidenceLabel}
                  </span>

                  <p className="mt-2 text-xs leading-6 text-[#f9e4c2]/70">
                    {benefit.evidence}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border pt-10 md:flex-row md:items-center">
          <div>
            <h3 className="text-2xl font-semibold text-primary">
              {data.ctaTitle}
            </h3>

            <p className="mt-2 text-sm leading-7 text-secondary">
              {data.ctaDescription}
            </p>
          </div>

          <Link
            href="/oem-odm"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-white transition hover:bg-accent"
          >
            {data.cta}
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
