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
    <div className="rounded-xl border border-[#ead4b5]/30 bg-[#671022] p-4 [&_.text-secondary]:text-[#ead7c2] [&_.text-primary]:text-[#fff1d9] [&_.text-accent]:text-[#e7c68f] [&_button]:text-[#ead7c2] [&_.border-border]:border-[#ead4b5]/30">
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
              "flex-1 justify-between rounded-xl px-3.5 text-xs",
            )}
          >
            <span>{isZh ? "前往提交询盘" : "Proceed to Inquiry"}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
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
