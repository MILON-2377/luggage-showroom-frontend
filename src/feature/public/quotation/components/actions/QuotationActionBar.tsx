"use client";

import { Check, MessageSquareDiff, X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

interface QuotationActionBarProps {
  disabled?: boolean;
  onOpenAccept: () => void;
  onOpenChangeRequest: () => void;
  onOpenReject: () => void;
}

export default function QuotationActionBar({
  disabled = false,
  onOpenAccept,
  onOpenChangeRequest,
  onOpenReject,
}: QuotationActionBarProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  return (
    <section className="rounded-3xl border border-border bg-background p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-serif text-xl font-normal text-primary">
            {isZh ? "报价单确认与反馈" : "Respond to This Quotation"}
          </h2>
          <p className="mt-1 text-xs text-secondary">
            {isZh
              ? "请确认接受报价、提交修改建议或拒绝此报价单。"
              : "Approve the current terms, request adjustments, or decline this offer."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="ghost"
            disabled={disabled}
            onClick={onOpenReject}
            className="gap-1.5 rounded-xl text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="size-3.5" aria-hidden="true" />
            <span>{isZh ? "拒绝报价" : "Decline"}</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={onOpenChangeRequest}
            className="gap-1.5 rounded-xl text-xs"
          >
            <MessageSquareDiff
              className="size-3.5 text-accent"
              aria-hidden="true"
            />
            <span>{isZh ? "申请修改" : "Request Changes"}</span>
          </Button>

          <Button
            type="button"
            variant="default"
            disabled={disabled}
            onClick={onOpenAccept}
            className="gap-1.5 rounded-xl text-xs"
          >
            <Check className="size-3.5" aria-hidden="true" />
            <span>{isZh ? "确认接受报价" : "Accept Quotation"}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}