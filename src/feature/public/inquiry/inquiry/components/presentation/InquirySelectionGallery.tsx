"use client";

import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useLanguage } from "@/src/providers";
import InquiryItemList from "../items/InquiryItemList";
import AddCustomItemCard from "../items/AddCustomItemCard";

export default function InquirySelectionGallery({ fieldErrors }: {
  fieldErrors: Record<string, string>;
}) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  return (
    <section id="inquiry-selection" aria-labelledby="inquiry-selection-title" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-[#ccb08a]/50 pb-5">
        <div className="border-l-[3px] border-[#7a1325] pl-4">
          <p className="mb-2 text-[9px] font-medium tracking-[0.24em] text-[#997444]">{isZh ? "精心挑选 · 自由定制" : "CURATED BY YOU · MADE FOR YOUR BRAND"}</p>
          <h2 id="inquiry-selection-title" className="font-serif text-2xl font-normal text-primary sm:text-3xl">{isZh ? "为您精选的询盘款式" : "Selected for your inquiry"}</h2>
          <p className="mt-2 max-w-xl text-xs leading-5 text-secondary">{isZh ? "调整每款商品的采购数量、目标价格与定制规格参数。" : "Adjust quantities, target pricing, and custom specifications for each item."}</p>
        </div>
        <Link href="/product" className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-[#c6a575]/70 bg-[#fffcf6]/70 py-1.5 pl-4 pr-1.5 text-xs font-medium text-[#7a1325] shadow-sm transition hover:border-[#7a1325] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a1325]">
          <Plus className="size-3.5" aria-hidden="true" />{isZh ? "添加更多产品" : "Add more products"}
          <span className="grid size-8 place-items-center rounded-full border border-[#d7bb91] bg-gradient-to-b from-[#fff4df] to-[#e6c795] shadow-[inset_0_1px_0_#fff]"><ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" /></span>
        </Link>
      </div>
      <InquiryItemList fieldErrors={fieldErrors} />
      <AddCustomItemCard />
    </section>
  );
}
