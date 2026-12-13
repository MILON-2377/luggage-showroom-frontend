"use client";

import Link from "next/link";
import { CheckCircle2, Copy, Check, Plus, ArrowLeft } from "lucide-react";
import { useState } from "react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import type { CreatePublicInquiryResponse } from "../../types/inquiry.types";

interface InquirySuccessReceiptProps {
  receipt: CreatePublicInquiryResponse;
  onStartNewInquiry: () => void;
}

export default function InquirySuccessReceipt({
  receipt,
  onStartNewInquiry,
}: InquirySuccessReceiptProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const [copied, setCopied] = useState(false);

  async function handleCopyNumber() {
    try {
      await navigator.clipboard.writeText(receipt.inquiry_number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <section
      aria-live="polite"
      className="mx-auto max-w-2xl rounded-3xl border border-accent/30 bg-surface p-6 text-center sm:p-10"
    >
      <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
        <CheckCircle2 className="size-7" aria-hidden="true" />
      </div>

      <h2 className="mt-5 font-serif text-3xl font-normal text-primary sm:text-4xl">
        {isZh ? "询盘已成功提交" : "Inquiry Submitted Successfully"}
      </h2>

      <p className="mx-auto mt-2.5 max-w-lg text-xs leading-6 text-secondary sm:text-sm">
        {isZh
          ? "我们的外贸业务团队已收到您的询盘清单与需求详情，将在 24 小时内通过邮箱与您联系并提供正式报价。"
          : "Our export sales specialists have received your inquiry list and details. We will respond via email with a formal quotation within 24 hours."}
      </p>

      <div className="mt-6 rounded-2xl border border-border bg-background p-4 sm:p-5">
        <p className="text-[11px] tracking-wider text-secondary uppercase">
          {isZh ? "询盘参考编号" : "Inquiry Reference Number"}
        </p>

        <div className="mt-1.5 flex items-center justify-center gap-2">
          <span className="font-mono text-lg font-semibold text-accent sm:text-xl">
            {receipt.inquiry_number}
          </span>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleCopyNumber}
            aria-label={isZh ? "复制询盘编号" : "Copy inquiry number"}
            className="size-8 rounded-lg text-secondary hover:text-primary"
          >
            {copied ? (
              <Check className="size-4 text-emerald-500" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
          </Button>
        </div>

        <p className="mt-2 font-mono text-[11px] text-secondary">
          ID: {receipt.inquiry_id}
        </p>
      </div>

      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/product"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 gap-2 rounded-xl px-5 text-xs",
          )}
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>{isZh ? "返回产品目录" : "Back to Product Catalog"}</span>
        </Link>

        <Button
          type="button"
          size="lg"
          onClick={onStartNewInquiry}
          className="h-11 gap-2 rounded-xl px-5 text-xs"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          <span>{isZh ? "发起新的询盘" : "Start Another Inquiry"}</span>
        </Button>
      </div>
    </section>
  );
}