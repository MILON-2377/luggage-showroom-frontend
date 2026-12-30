"use client";

import { ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { ContactIcon } from "./ContactIcon";

type ContactMethodsProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  business: any;
  copied: boolean;
  copyEmail: () => Promise<void>;
  phoneHref: string;
  whatsapp: string;
};

export function ContactMethods({
  data,
  business,
  copied,
  copyEmail,
  phoneHref,
  whatsapp,
}: ContactMethodsProps) {
  return (
    <section id="contact-methods" aria-labelledby="contact-methods-heading">
      <div className="mb-[30px] flex items-end justify-between gap-[35px] [&>p]:mb-[6px] [&>p]:max-w-[340px] [&>p]:text-[11px] max-[720px]:block max-[720px]:[&>p]:mt-[15px]">
        <div>
          <span className="block text-[9px] leading-[1.8] tracking-[0.2em] text-accent">
            {data.contactMethods.eyebrow}
          </span>

          <h2
            id="contact-methods-heading"
            className="my-3 font-serif text-[clamp(30px,3.2vw,43px)] font-normal leading-[1.2] tracking-[-0.03em]"
          >
            {data.contactMethods.title}
          </h2>
        </div>

        <p className="text-[13px] leading-[1.9] text-secondary">{data.contactMethods.description}</p>
      </div>

      <div className="grid grid-cols-3 gap-5 max-[1000px]:gap-3 max-[720px]:grid-cols-1">
        <article className="rounded-t-[60px] rounded-b-[6px] border border-border bg-surface px-6 py-[30px] shadow-[0_16px_30px_-22px_rgba(80,60,30,0.4)] transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-[5px] hover:shadow-[0_20px_36px_#17171708] [&>p]:mt-[13px] [&>p]:mb-5 [&>p]:min-h-11 [&>p]:text-[11px] max-[1000px]:px-[18px] max-[1000px]:py-7 max-[720px]:rounded-t-[40px] max-[720px]:rounded-b-[5px] max-[720px]:p-[25px] max-[720px]:[&>p]:min-h-0">
          <div className="mx-[6px] mt-[5px] mb-[30px] flex items-center justify-between text-accent [&_span]:font-serif [&_span]:text-[15px] [&_span]:italic max-[720px]:mb-5">
            <ContactIcon kind="email" />
            <span>02</span>
          </div>

          <span className="block text-[9px] leading-[1.8] tracking-[0.2em] text-accent">
            {data.email.label}
          </span>

          <a
            className="mt-[15px] block text-[clamp(12px,1.3vw,17px)] [overflow-wrap:anywhere] max-[720px]:text-[17px]"
            href={`mailto:${business.email}`}
          >
            {business.email}
          </a>

          <p className="text-[13px] leading-[1.9] text-secondary">{data.email.description}</p>

          <Button
            variant="link"
            className="inline-flex h-auto items-center justify-start gap-1 rounded-none border-b border-[#a58b6555] bg-transparent p-0 pb-[5px] text-[10px] font-normal text-primary underline-offset-4"
            onClick={copyEmail}
            type="button"
            aria-live="polite"
          >
            {copied ? data.email.copied : data.email.copy}
            {copied ? (
              <Check className="size-3" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="size-3" aria-hidden="true" />
            )}
          </Button>
        </article>

        <article className="rounded-t-[60px] rounded-b-[6px] border border-border bg-surface px-6 py-[30px] shadow-[0_16px_30px_-22px_rgba(80,60,30,0.4)] transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-[5px] hover:shadow-[0_20px_36px_#17171708] [&>p]:mt-[13px] [&>p]:mb-5 [&>p]:min-h-11 [&>p]:text-[11px] max-[1000px]:px-[18px] max-[1000px]:py-7 max-[720px]:rounded-t-[40px] max-[720px]:rounded-b-[5px] max-[720px]:p-[25px] max-[720px]:[&>p]:min-h-0">
          <div className="mx-[6px] mt-[5px] mb-[30px] flex items-center justify-between text-accent [&_span]:font-serif [&_span]:text-[15px] [&_span]:italic max-[720px]:mb-5">
            <ContactIcon kind="phone" />
            <span>03</span>
          </div>

          <span className="block text-[9px] leading-[1.8] tracking-[0.2em] text-accent">
            {data.telephone.label}
          </span>

          <a
            className="mt-[13px] block font-serif text-[22px] font-normal leading-[1.4]"
            href={`tel:${phoneHref}`}
          >
            {business.phonePrimary}
          </a>

          <p className="text-[13px] leading-[1.9] text-secondary">{data.telephone.description}</p>

          <a
            className="inline-flex h-auto items-center justify-start gap-1 rounded-none border-b border-[#a58b6555] bg-transparent p-0 pb-[5px] text-[10px] font-normal text-primary underline-offset-4"
            href={`tel:${phoneHref}`}
          >
            {data.telephone.button} <ArrowUpRight className="inline size-3" aria-hidden="true" />
          </a>
        </article>

        <article className="rounded-t-[60px] rounded-b-[6px] border border-border bg-surface px-6 py-[30px] shadow-[0_16px_30px_-22px_rgba(80,60,30,0.4)] transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-[5px] hover:shadow-[0_20px_36px_#17171708] [&>p]:mt-[13px] [&>p]:mb-5 [&>p]:min-h-11 [&>p]:text-[11px] max-[1000px]:px-[18px] max-[1000px]:py-7 max-[720px]:rounded-t-[40px] max-[720px]:rounded-b-[5px] max-[720px]:p-[25px] max-[720px]:[&>p]:min-h-0">
          <div className="mx-[6px] mt-[5px] mb-[30px] flex items-center justify-between text-accent [&_span]:font-serif [&_span]:text-[15px] [&_span]:italic max-[720px]:mb-5">
            <ContactIcon kind="chat" />
            <span>04</span>
          </div>

          <span className="block text-[9px] leading-[1.8] tracking-[0.2em] text-accent">
            {data.whatsapp.label}
          </span>

          <h3 className="mt-[13px] block font-serif text-[22px] font-normal leading-[1.4]">
            {data.whatsapp.title}
          </h3>

          <p className="text-[13px] leading-[1.9] text-secondary">
            {whatsapp ? `+${whatsapp}` : data.whatsapp.description}
          </p>

          <a
            className="inline-flex h-auto items-center justify-start gap-1 rounded-none border-b border-[#a58b6555] bg-transparent p-0 pb-[5px] text-[10px] font-normal text-primary underline-offset-4"
            href={
              whatsapp
                ? `https://wa.me/${whatsapp}`
                : `mailto:${business.email}?subject=${encodeURIComponent(data.whatsapp.request)}`
            }
            {...(whatsapp
              ? {
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {})}
          >
            {whatsapp ? data.whatsapp.open : data.whatsapp.request}{" "}
            <ArrowUpRight className="inline size-3" aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}