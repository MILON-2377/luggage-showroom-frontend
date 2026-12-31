"use client";

import Image from "next/image";
import { useLanguage } from "@/src/providers";

import {
  Factory,
  Box,
  Palette,
  ShieldCheck,
  BriefcaseBusiness,
} from "lucide-react";

const benefitIcons = [
  <Factory key="factory" />,
  <Box key="design" />,
  <Palette key="palette" />,
  <ShieldCheck key="quality" />,
  <BriefcaseBusiness key="support" />,
];

const partnerImages = [
  {
    src: "/manufacturing-atelier/production/sewing.webp",
    alt: "Factory production environment",
    label: "Manufacturing",
  },
  {
    src: "/manufacturing-atelier/story/materials.webp",
    alt: "Pencil case materials and trim",
    label: "Product Development",
  },
  {
    src: "/manufacturing-atelier/story/team.webp",
    alt: "Team sewing cases in the workshop",
    label: "People & Partnership",
  },
];

export default function WhyPartnerWithUs() {
  const { t } = useLanguage();
  const data = t.whyPartner;

  return (
    <section
      id="partnership"
      className="overflow-hidden bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="cc-editorial">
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
          <div className="cc-triptych">
            {partnerImages.map((item, index) => (
              <div key={item.src} className="group relative overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <span className="cc-photo-label">
                  <i aria-hidden="true">0{index + 1}</i>
                  {data.photoLabels[index]}
                </span>
              </div>
            ))}
          </div>
        </div>
        <section id="home-capabilities" className="mt-20 md:mt-28">
          {/* Section Heading */}
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                {t.manufacturing.eyebrow}
              </span>

              <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-primary md:text-5xl">
                {t.manufacturing.title}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-secondary md:text-base">
              {t.manufacturing.description}
            </p>
          </div>
          {/* Full-width Manufacturing Video */}
          <div className="group relative h-[440px] overflow-hidden rounded-2xl bg-surface md:h-[480px]">
            {/* Background Video */}
            <video
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="auto"
              poster="/manufacturing-factory.jpg"
              aria-label="Luggage manufacturing factory production video"
            >
              <source src="/manufacturing-factory.mp4" type="video/mp4" />
              Your browser does not support HTML video.
            </video>

            {/* Dark Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

            {/* Video Content */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-7 md:max-w-2xl md:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
                {t.manufacturing.imageEyebrow}
              </span>

              <h3 className="mt-4 max-w-xl text-2xl font-semibold leading-tight text-white md:text-5xl">
                {t.manufacturing.imageTitle}
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
                {t.manufacturing.imageDescription}
              </p>
            </div>

            {/* Video Label */}
            <div className="pointer-events-none absolute right-6 top-6 hidden rounded-full border border-white/30 bg-black/30 px-5 py-2 text-xs font-medium tracking-wider text-white backdrop-blur-sm md:block">
              {t.manufacturing.imageLabel}
            </div>
          </div>
        </section>
        <div className="cc-editorial">
          {/* Benefits */}
          <div id="advantages" className="mt-16">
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

            <div className="cc-benefits">
              {data.benefits.map((benefit, index) => (
                <article
                  key={benefit.number}
                  className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-accent">
                      {benefit.number}
                    </span>

                    <div className="cc-brass">{benefitIcons[index]}</div>
                  </div>

                  <h4 className="mt-8 text-lg font-semibold text-primary">
                    {benefit.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-secondary">
                    {benefit.description}
                  </p>

                  <div className="mt-6 border-t border-border pt-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                      {data.evidenceLabel}
                    </span>

                    <p className="mt-2 text-xs leading-6 text-secondary">
                      {benefit.evidence}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
