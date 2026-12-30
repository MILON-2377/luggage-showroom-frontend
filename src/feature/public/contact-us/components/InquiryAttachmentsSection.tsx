"use client";

import { useRef, type ChangeEvent } from "react";
import { FileText, Loader2, Paperclip, X } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import {
    MAX_INQUIRY_ATTACHMENTS,
    type UploadedInquiryAttachment,
} from "../hooks/usePublicInquiry";

const ATTACHMENT_ACCEPT_ATTR =
    ".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.xls,.xlsx,.csv,image/jpeg,image/png,image/webp,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv";

function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

type InquiryAttachmentsSectionProps = {
    attachments: UploadedInquiryAttachment[];
    isUploading: boolean;
    uploadError: string | null;
    onClearError: () => void;
    onUploadFile: (file: File) => Promise<unknown>;
    onRemoveAttachment: (localId: string) => void;
};

export function InquiryAttachmentsSection({
    attachments,
    isUploading,
    uploadError,
    onClearError,
    onUploadFile,
    onRemoveAttachment,
}: InquiryAttachmentsSectionProps) {
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    async function handleFileSelection(event: ChangeEvent<HTMLInputElement>) {
        const files = Array.from(event.target.files ?? []);
        event.target.value = "";
        if (files.length === 0) return;

        for (const file of files) {
            await onUploadFile(file);
        }
    }

    return (
        <div className="space-y-3 border-t border-border pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <span className="block text-xs font-medium text-primary">
                        Attachments ({attachments.length} /{" "}
                        {MAX_INQUIRY_ATTACHMENTS})
                    </span>
                    <span className="block text-[11px] text-secondary">
                        Tech packs, reference photos, or spec sheets (JPEG, PNG, WebP, PDF, DOCX, XLSX, CSV up to 10 MB each).
                    </span>
                </div>

                <div>
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept={ATTACHMENT_ACCEPT_ATTR}
                        onChange={(e) => {
                            void handleFileSelection(e);
                        }}
                        className="hidden"
                    />
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={
                            isUploading ||
                            attachments.length >= MAX_INQUIRY_ATTACHMENTS
                        }
                        onClick={() => {
                            onClearError();
                            fileInputRef.current?.click();
                        }}
                        className="border-[#a58b65]/45 text-xs text-accent hover:bg-[#a58b65]/10"
                    >
                        {isUploading ? (
                            <>
                                <Loader2
                                    className="mr-1.5 size-3.5 animate-spin"
                                    aria-hidden="true"
                                />
                                Uploading...
                            </>
                        ) : (
                            <>
                                <Paperclip
                                    className="mr-1.5 size-3.5"
                                    aria-hidden="true"
                                />
                                Attach Files
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {uploadError && (
                <p role="alert" className="text-xs text-red-400">
                    {uploadError}
                </p>
            )}

            {attachments.length > 0 && (
                <ul className="divide-y divide-border border border-border bg-background/60">
                    {attachments.map((file) => (
                        <li
                            key={file.localId}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                        >
                            <div className="flex min-w-0 items-center gap-2.5">
                                <FileText
                                    className="size-4 shrink-0 text-accent"
                                    aria-hidden="true"
                                />
                                <div className="min-w-0">
                                    <div className="truncate font-medium text-primary">
                                        {file.fileName}
                                    </div>
                                    <div className="text-[11px] text-secondary">
                                        {formatFileSize(file.fileSize)}
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => onRemoveAttachment(file.localId)}
                                className="p-1 text-secondary hover:text-red-400"
                                aria-label={`Remove ${file.fileName}`}
                            >
                                <X className="size-4" aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}