"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronUp, CircleHelp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/src/providers";
import { InquiryBasketDrawer } from "@/src/feature/public/inquiry";

const link = "inline-flex items-center gap-2 transition-colors hover:text-[#901733] hover:underline underline-offset-4 focus-visible:outline-offset-4";
const title = "mb-5 min-h-12 font-serif text-base sm:min-h-0 font-semibold uppercase tracking-[.14em] text-[#691322] xl:text-lg";
const column = "border-[#bd8b4280] lg:border-l lg:pl-[3vw] 2xl:pl-12";
const icon = "grid size-10 place-items-center rounded-full transition-colors hover:bg-[#701124] hover:text-white";
const texture = "bg-[url('/footer/atelier.webp')] bg-no-repeat";

export default function FinalCtaSection() {
  const { t, locale, setLocale } = useLanguage();
  const [basketOpen, setBasketOpen] = useState(false);
  const copy = t.finalCta.footer;
  const company = t.companyContact;
  const email = "mailto:" + t.finalCta.contactInfo.email;

  return (
    <footer className="bg-[#f9e9d8] text-[#322014]">
      {/* The seam, paper and leather share one artwork. Keep the seal round at every width. */}
      <div aria-hidden className={texture + " h-[max(80px,7.8vw)] bg-top bg-size-[max(1026px,100%)_auto]"} />
      <div className={texture + " bg-center bg-size-[auto_180%] lg:bg-size-[100%_180%]"}>
        <div className="mx-auto grid max-w-[1536px] grid-cols-2 gap-y-8 px-[5%] pt-3 pb-9 text-sm sm:text-base lg:grid-cols-[1.3fr_1fr_1.15fr_1.05fr] lg:py-10 xl:text-lg">
          <div className="col-span-2 flex flex-col items-center lg:col-span-1 lg:items-start lg:pr-7">
            <Link href="/" className="w-56 lg:w-[95%] lg:max-w-80">
              <Image src="/footer/chu-cheng.webp" width={2172} height={724} unoptimized
                alt="初橙 CHU CHENG" className="h-auto w-full scale-125 transition-transform motion-safe:hover:scale-[1.28]" />
            </Link>
            <p className="mt-5 text-center lg:text-left">{company.companyName}</p>
            <div className="mt-2 flex gap-3 lg:-ml-2">
              <Link href="/contact-us" aria-label={copy.contact} title={copy.contact} className={icon}><MessageCircle /></Link>
              <a href={company.phoneHref} aria-label={company.call} title={company.phoneDisplay} className={icon}><Phone /></a>
              <Link href="/faq" aria-label={copy.faq} title={copy.faq} className={icon}><CircleHelp /></Link>
            </div>
            <div role="group" aria-label={copy.language} className="flex items-center gap-4 font-serif">
              {(["en", "zh"] as const).map((lang) => (
                <button key={lang} type="button" lang={lang} aria-pressed={lang === locale}
                  onClick={() => setLocale(lang)}
                  className="min-h-11 cursor-pointer underline-offset-8 hover:underline aria-pressed:text-[#79122b] aria-pressed:underline aria-pressed:decoration-[#ac7734]">
                  {lang === "en" ? "EN" : "中文"}
                </button>
              ))}
            </div>
          </div>
          <nav aria-label={copy.discover} className={column}>
            <h2 className={title}>{copy.discover}</h2>
            <div className="flex flex-col items-start gap-4">
              <Link className={link} href="/products">{copy.products}</Link>
              <Link className={link} href="/manufacturing">{copy.manufacturing}</Link>
              <Link className={link} href="/oem-odm">{copy.services}</Link>
              <Link className={link} href="/about-us">{copy.about}</Link>
            </div>
          </nav>
          <nav aria-label={copy.client} className={column + " border-l pl-4 sm:pl-7"}>
            <h2 className={title}>{copy.client}</h2>
            <div className="flex flex-col items-start gap-4">
              <button type="button" aria-haspopup="dialog" className={link + " cursor-pointer text-left"} onClick={() => setBasketOpen(true)}>{copy.basket}</button>
              <Link className={link} href="/oem-odm">{copy.custom}</Link>
              <a className={link} href="#quality-control">{copy.quality}</a>
              <Link className={link} href="/contact-us">{copy.contact}</Link>
            </div>
          </nav>
          <div className={column + " col-span-2 border-t pt-6 text-center lg:col-span-1 lg:border-t-0 lg:pt-0 lg:text-left"}>
            <h2 className={title + " min-h-0!"}>{copy.touch}</h2>
            <div className="flex flex-col items-center gap-4 lg:items-start">
              <Link href="/contact-us" className={link} title={company.address}><MapPin className="size-5 shrink-0" />{copy.location}</Link>
              <a href={email} className={link}><Mail className="size-5 shrink-0" />{copy.email}<ArrowUpRight size={17} /></a>
              <Link href="/inquiry" className="group mt-2 inline-flex min-h-12 items-center justify-center gap-4 rounded-lg border-2 border-[#be904d] bg-linear-to-b from-[#81182a] to-[#48030f] px-5 py-3 font-serif text-lg text-[#fff5dd] shadow-md ring-1 ring-[#671422] transition-shadow hover:shadow-lg xl:px-8 xl:text-xl">
                {copy.quote}<ArrowUpRight className="size-5 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className={texture + " border-t-[4px] border-[#d1a353] bg-[#590e16] bg-bottom bg-size-[auto_660%] lg:bg-size-[100%_660%] font-serif text-[#fff5e3]"}>
        <div className="mx-auto flex max-w-[1536px] flex-col items-center justify-between gap-4 px-[5%] py-5 text-center text-sm lg:flex-row xl:text-base">
          <p>© 2026 {company.companyName}</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {copy.links.slice(0, 3).map((label) => (
              <a key={label} href={email + "?subject=" + encodeURIComponent(copy.request + " " + label)}
                title={copy.request + " " + label} className="underline-offset-4 hover:underline">{label}</a>
            ))}
          </div>
          <button type="button" className="group flex cursor-pointer items-center gap-3"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>
            {copy.top}<ChevronUp className="size-8 rounded-full border border-[#e7c783] p-1 text-[#e7c783] transition-transform motion-safe:group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
      {basketOpen && <InquiryBasketDrawer open onClose={() => setBasketOpen(false)} />}
    </footer>
  );
}
