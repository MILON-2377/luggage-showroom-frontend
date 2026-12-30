"use client";

import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  RotateCcw,
  Trash2,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

import type { InquiryAttachmentItem } from "../../types/inquiry.types";

interface InquiryAttachmentListProps {
  attachments: InquiryAttachmentItem[];
  onRetry: (localId: string) => void;
  onRemove: (localId: string) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function InquiryAttachmentList({
  attachments,
  onRetry,
  onRemove,
}: InquiryAttachmentListProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  if (attachments.length === 0) return null;

  return (
    <ul className="space-y-2">
      {attachments.map((item) => {
        const isBusy =
          item.phase === "initializing" ||
          item.phase === "uploading" ||
          item.phase === "confirming";

        return (
          <li
            key={item.localId}
            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <FileText
                className="size-4 shrink-0 text-secondary"
                aria-hidden="true"
              />

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-primary">
                  {item.fileName}
                </p>

                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="font-mono text-secondary tabular-nums">
                    {formatFileSize(item.fileSize)}
                  </span>

                  {isBusy && (
                    <span className="inline-flex items-center gap-1 text-accent">
                      <Loader2
                        className="size-3 animate-spin"
                        aria-hidden="true"
                      />
                      {item.phase === "confirming"
                        ? isZh
                          ? "确认中..."
                          : "Confirming..."
                        : isZh
                          ? "上传中..."
                          : "Uploading..."}
                    </span>
                  )}

                  {item.phase === "confirmed" && (
                    <span className="inline-flex items-center gap-1 text-emerald-500">
                      <CheckCircle2 className="size-3" aria-hidden="true" />
                      {isZh ? "已就绪" : "Ready"}
                    </span>
                  )}

                  {item.phase === "error" && (
                    <span className="inline-flex items-center gap-1 text-destructive">
                      <AlertCircle className="size-3" aria-hidden="true" />
                      {item.errorMessage ||
                        (isZh ? "上传失败" : "Upload failed")}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {item.phase === "error" && item.mediaAssetId !== undefined && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => onRetry(item.localId)}
                  aria-label={
                    isZh
                      ? `重试上传 ${item.fileName}`
                      : `Retry upload ${item.fileName}`
                  }
                  className="size-7 rounded-lg text-secondary hover:text-primary"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                </Button>
              )}

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onRemove(item.localId)}
                aria-label={
                  isZh ? `移除 ${item.fileName}` : `Remove ${item.fileName}`
                }
                className="size-7 rounded-lg text-secondary hover:text-destructive"
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}