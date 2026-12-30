"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

import { MAX_INQUIRY_ATTACHMENTS } from "../../schemas/inquiry.schema";

const FILE_INPUT_ACCEPT =
  "image/jpeg,image/png,image/webp,application/pdf,.doc,.docx,.xls,.xlsx,.csv";

interface InquiryAttachmentDropzoneProps {
  currentCount: number;
  selectionError: string | null;
  onFilesSelected: (files: FileList | File[]) => void;
}

export default function InquiryAttachmentDropzone({
  currentCount,
  selectionError,
  onFilesSelected,
}: InquiryAttachmentDropzoneProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const isMaxReached = currentCount >= MAX_INQUIRY_ATTACHMENTS;

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(e.target.files);
      e.target.value = "";
    }
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    if (isMaxReached) return;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  }

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!isMaxReached) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-6 text-center transition-colors",
          isDragging
            ? "border-accent bg-accent/10"
            : "border-[#be955f] bg-[#f9eddb]/70 hover:border-[#7a1325] hover:bg-[#fff8ec]",
          isMaxReached && "pointer-events-none opacity-60",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={FILE_INPUT_ACCEPT}
          onChange={handleInputChange}
          disabled={isMaxReached}
          aria-label={isZh ? "选择询盘附件" : "Select inquiry attachments"}
          className="hidden"
        />

        <UploadCloud
          className="size-7 text-accent"
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <p className="mt-2.5 text-xs font-medium text-primary">
          {isZh
            ? "拖拽设计稿、尺寸表或参考图至此，或点击上传"
            : "Drag & drop tech packs, size charts, or reference files here"}
        </p>

        <p className="mt-1 text-[11px] text-secondary">
          {isZh
            ? `支持 JPG, PNG, WebP, PDF, Word, Excel, CSV · 单文件 ≤ 10MB（已传 ${currentCount}/${MAX_INQUIRY_ATTACHMENTS}）`
            : `JPG, PNG, WebP, PDF, Word, Excel, CSV · Max 10 MB each (${currentCount}/${MAX_INQUIRY_ATTACHMENTS})`}
        </p>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isMaxReached}
          onClick={() => inputRef.current?.click()}
          className="mt-3.5 rounded-xl px-4 text-xs"
        >
          {isZh ? "选择文件" : "Choose Files"}
        </Button>
      </div>

      {selectionError && (
        <p className="text-xs text-destructive" role="alert">
          {selectionError}
        </p>
      )}
    </div>
  );
}