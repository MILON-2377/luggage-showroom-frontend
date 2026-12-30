"use client";

import { Clock3, Layers3, Paperclip } from "lucide-react";
import { useLanguage } from "@/src/providers";
import InquiryBasketSummary from "../basket/InquiryBasketSummary";

export default function InquiryConciergePanel({ readyAttachmentCount }: {
  readyAttachmentCount: number;
}) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const details = [
    { icon: Layers3, text: isZh ? "单次最多支持 50 款商品合并询价" : "Combine up to 50 catalog or custom items in one inquiry" },
    { icon: Paperclip, text: isZh ? "支持上传最多 10 个技术包或参考图附件" : "Attach up to 10 tech packs, size charts, or photos" },
    { icon: Clock3, text: isZh ? "专属外贸顾问将在 24 小时内邮件回复" : "Dedicated export specialists reply within 24 hours" },
  ];
  return (
    <aside aria-labelledby="inquiry-summary-title" className="relative isolate overflow-hidden rounded-[26px] border-4 border-double border-[#c69d63] bg-[radial-gradient(ellipse_at_90%_100%,#b0424e44,transparent_60%),linear-gradient(145deg,#8b172b,#480c17_65%,#6b1323)] p-6 text-[#fff1dc] shadow-[0_14px_35px_-12px_#51151a77] lg:sticky lg:top-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-6 -z-10 size-48 rounded-full border border-[#e4c28b]/10 shadow-[0_0_0_24px_#e4c28b06,0_0_0_60px_#e4c28b04]" />
      <p className="mb-5 text-[9px] tracking-[0.26em] text-[#e2bd87]">{isZh ? "从精选到报价" : "FROM SELECTION TO QUOTATION"}</p>
      <h2 id="inquiry-summary-title" className="font-serif text-3xl italic leading-tight">{isZh ? "您的询盘概览" : "Your inquiry at a glance"}</h2>
      <div className="my-6 flex items-center gap-3 border-y border-[#e1c59c]/40 py-5 text-sm">
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#e7c68f]/40 bg-white/5"><Paperclip className="size-5 text-[#e9c995]" aria-hidden="true" /></span>
        <span><strong className="font-serif text-2xl font-normal tabular-nums">{readyAttachmentCount}</strong> {isZh ? "个已就绪附件" : "ready attachments"}</span>
      </div>
      <InquiryBasketSummary />
      <div className="mt-6 border-t border-[#e1c59c]/40 pt-6">
        <h3 className="font-serif text-2xl italic text-[#fff0d6]">{isZh ? "报价响应说明" : "Quotation Turnaround"}</h3>
        <ul className="mt-5 space-y-5">
          {details.map(({ icon: Icon, text }, index) => <li key={index} className="flex items-start gap-3 text-xs leading-6 text-[#f4e3cc]"><Icon className="mt-1 size-5 shrink-0 text-[#e1bd89]" strokeWidth={1.4} aria-hidden="true" /><span>{text}</span></li>)}
        </ul>
      </div>
    </aside>
  );
}
