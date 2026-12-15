"use client";

import { ArrowRight, Trash2 } from "lucide-react";
import Link from "next/link";

import { Button, buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import { MAX_INQUIRY_ITEMS } from "../../schemas/inquiry.schema";
import { useInquiryBasket } from "../../hooks/useInquiryBasket";

interface InquiryBasketSummaryProps {
  showCheckoutLink?: boolean;
  onCheckoutClick?: () => void;
}

export default function InquiryBasketSummary({
  showCheckoutLink = false,
  onCheckoutClick,
}: InquiryBasketSummaryProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const { totalCount, totalQuantity, clearBasket } = useInquiryBasket();

  if (totalCount === 0) return null;

  return (
    <div className="rounded-[20px] border-4 border-double border-[#c69d63] bg-[radial-gradient(ellipse_at_100%_100%,#b0424e44,transparent_60%),linear-gradient(145deg,#8b172b,#480c17_65%,#6b1323)] p-4 shadow-[0_5px_18px_#51151a22] [&_.text-secondary]:text-[#ead7c2] [&_.text-primary]:text-[#fff1d9] [&_.text-accent]:text-[#e7c68f] [&_button]:text-[#ead7c2] [&_.border-border]:border-[#ead4b5]/30">
      <p className="mb-4 text-[9px] tracking-[0.2em] text-[#e2bd87]">{isZh ? "您的询盘概览" : "YOUR INQUIRY AT A GLANCE"}</p>
      <div className="flex items-center justify-between text-xs">
        <span className="text-secondary">
          {isZh ? "已选款式" : "Selected Items"}
        </span>
        <span className="font-mono font-medium text-primary tabular-nums">
          {totalCount} / {MAX_INQUIRY_ITEMS}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-secondary">
          {isZh ? "总需求数量" : "Total Quantity"}
        </span>
        <span className="font-mono font-medium text-accent tabular-nums">
          {totalQuantity.toLocaleString()} {isZh ? "件" : "units"}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
        {showCheckoutLink && (
          <Link
            href="/inquiry"
            onClick={onCheckoutClick}
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "group min-h-11 flex-1 justify-between gap-2 rounded-full border border-[#d1af75] bg-[linear-gradient(135deg,#921d36,#5a0e1e)] px-4 font-serif text-sm font-normal text-[#fff1dc] shadow-[inset_0_1px_0_#ffffff33] transition hover:brightness-110",
            )}
          >
            <span>{isZh ? "查看并申请报价" : "Review & request quotation"}</span>
            <ArrowRight className="size-7 shrink-0 rounded-full border border-[#d2ac70] bg-[linear-gradient(#fff0cc,#c9a36b)] p-1.5 text-[#5b1c22] transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
          </Link>
        )}

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={clearBasket}
          aria-label={isZh ? "清空询盘清单" : "Clear inquiry list"}
          className="gap-1.5 rounded-xl px-2.5 text-xs text-secondary hover:text-destructive"
        >
          <Trash2 className="size-3.5" aria-hidden="true" />
          <span>{isZh ? "清空" : "Clear"}</span>
        </Button>
      </div>
    </div>
  );
}
