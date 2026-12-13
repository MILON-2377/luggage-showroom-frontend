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
    <div className="space-y-3 rounded-2xl border border-border bg-surface p-4 sm:p-5">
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
          className="h-11 gap-2 rounded-xl px-6 text-xs font-medium"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>{isZh ? "正在提交询盘..." : "Submitting Inquiry..."}</span>
            </>
          ) : (
            <>
              <Send className="size-3.5" aria-hidden="true" />
              <span>{isZh ? "提交正式询盘" : "Submit Official Inquiry"}</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}