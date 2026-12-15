"use client";

import { AlertCircle, Loader2, Send } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

interface InquirySubmitBarProps {
  itemCount: number;
  confirmedAttachmentCount: number;
  isUploadingAttachments: boolean;
  hasFailedAttachments: boolean;
  isSubmitting: boolean;
  submitError: string | null;
}

export default function InquirySubmitBar({
  itemCount,
  confirmedAttachmentCount,
  isUploadingAttachments,
  hasFailedAttachments,
  isSubmitting,
  submitError,
}: InquirySubmitBarProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const isDisabled = isSubmitting || isUploadingAttachments;

  return (
    <div className="space-y-3 rounded-[24px] border border-[#d0b697] bg-[#fffbf3]/90 p-5 shadow-[0_12px_24px_-14px_#805c3577] sm:p-6">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {isUploadingAttachments && (
        <p className="text-xs text-accent">
          {isZh
            ? "附件仍在上传确认中，完成后即可提交询盘..."
            : "Waiting for attachments to finish uploading before submission..."}
        </p>
      )}

      {!isUploadingAttachments && hasFailedAttachments && (
        <p className="text-xs text-secondary">
          {isZh
            ? "部分附件上传失败，您可以重试、移除，或仅携带已就绪附件提交。"
            : "Some attachments failed to upload. You can retry, remove them, or submit with ready files only."}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-secondary">
          {isZh ? (
            <>
              已选{" "}
              <span className="font-mono font-medium text-primary tabular-nums">
                {itemCount}
              </span>{" "}
              款商品 ·{" "}
              <span className="font-mono font-medium text-primary tabular-nums">
                {confirmedAttachmentCount}
              </span>{" "}
              个已就绪附件
            </>
          ) : (
            <>
              <span className="font-mono font-medium text-primary tabular-nums">
                {itemCount}
              </span>{" "}
              item{itemCount === 1 ? "" : "s"} ·{" "}
              <span className="font-mono font-medium text-primary tabular-nums">
                {confirmedAttachmentCount}
              </span>{" "}
              ready attachment{confirmedAttachmentCount === 1 ? "" : "s"}
            </>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isDisabled}
          className="group h-14 gap-4 rounded-full border-4 border-double border-[#d8b576] bg-[linear-gradient(140deg,#9c1e39,#590a1b)] px-7 font-serif text-xl font-normal text-[#fff0d9] shadow-[0_5px_12px_#64132433,inset_0_1px_0_#ffffff55] transition hover:brightness-110 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>{isZh ? "正在提交询盘..." : "Submitting Inquiry..."}</span>
            </>
          ) : (
            <>
              <Send className="size-7 rounded-full bg-[#eed3a5] p-1.5 text-[#5e241b] transition-transform group-hover:rotate-[-12deg] motion-reduce:transform-none" aria-hidden="true" />
              <span>{isZh ? "提交正式询盘" : "Submit Official Inquiry"}</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}