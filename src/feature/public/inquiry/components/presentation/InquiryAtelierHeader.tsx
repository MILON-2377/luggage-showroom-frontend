"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

export default function InquiryAtelierHeader({ action }: { action?: ReactNode }) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  return (
    <header className="relative pb-10 sm:pb-12">
      <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto_1fr]">
        <Link href="/product" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "group w-fit gap-2 rounded-full border border-[#d0b38b]/60 bg-white/40 px-4 text-xs text-[#5b261f] shadow-sm transition hover:border-[#aa8050] hover:bg-white/80")}>
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
          {isZh ? "继续浏览产品目录" : "Back to Catalog"}
        </Link>

        <div className="row-start-1 text-center sm:col-start-2">
          <p className="font-serif text-2xl tracking-[0.16em] text-[#4c211b] sm:text-3xl">CHUCHENG</p>
          <p className="mt-1 text-[11px] tracking-wide text-[#795e4e]">Yiwu Chucheng Bags Co., Ltd.</p>
        </div>

        {action && <div className="absolute right-0 top-[4.5rem] sm:static sm:justify-self-end">{action}</div>}
      </div>

      <div className="mx-auto mt-10 max-w-5xl text-center sm:mt-12">
        <div aria-hidden="true" className="mx-auto mb-6 flex w-40 items-center gap-4 text-[#b58b54]">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-current" />
          <span className="size-1.5 rotate-45 border border-current" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-current" />
        </div>
        <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#351b16] sm:text-5xl lg:text-6xl">
          {isZh ? <>您的精选。<em className="text-[#7a1325]">您的下一季系列。</em></> : <>Your selection. <em className="text-[#7a1325]">Your next collection.</em></>}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-secondary sm:text-base">
          {isZh
            ? "支持多款式合并询价、定制规格填写及设计稿附件上传。提交后将生成唯一询盘参考编号。"
            : "Combine multiple catalog items or custom specifications in a single inquiry, attach reference tech packs, and receive an instant inquiry reference number."}
        </p>
        <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-[#b58b54]/60 bg-[linear-gradient(180deg,#fffaf0,#f1dfc5)] px-5 py-2 text-[11px] tracking-wide text-[#74202c] shadow-[0_3px_8px_#9e794222,inset_0_1px_0_#fff]">
          <ShieldCheck className="size-4 text-[#a3763e]" aria-hidden="true" />
          {isZh ? "B2B 批发与 OEM/ODM 通道" : "B2B Wholesale & OEM/ODM"}
        </div>
      </div>
    </header>
  );
}
