"use client";

import { Download } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { FormSection } from "@/src/feature/common/components/form";

import { useInquiryAttachmentDownload } from "../../hooks/useInquiries";
import type { InquiryDetailAttachmentResponse } from "../../types/inquiry.types";
import { formatInquiryDateTime } from "../../utils/inquiry-detail.formatters.utils";

type InquiryAttachmentsSectionProps = {
    inquiryId: string;
    attachments: InquiryDetailAttachmentResponse[];
};

export function InquiryAttachmentsSection({
    inquiryId,
    attachments,
}: InquiryAttachmentsSectionProps) {
    const { triggerDownload } = useInquiryAttachmentDownload();

    return (
        <FormSection
            title="Attachments"
            badge={`${attachments.length} file${attachments.length === 1 ? "" : "s"}`}
            description="Supporting documents and reference files uploaded by the customer."
        >
            {attachments.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No files attached to this inquiry.
                </p>
            ) : (
                <ul className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
                    {attachments.map((attachment) => (
                        <li
                            key={attachment.id}
                            className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 text-xs"
                        >
                            <div className="min-w-0">
                                <div className="truncate font-medium text-[var(--foreground)]">
                                    {attachment.file_name}
                                </div>
                                <div className="font-mono text-[11px] text-[var(--muted-foreground)]">
                                    Asset: {attachment.media_asset_id}
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="text-[11px] text-[var(--muted-foreground)]">
                                    {formatInquiryDateTime(attachment.created_at)}
                                </span>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                        triggerDownload(inquiryId, attachment.id)
                                    }
                                    aria-label={`Download ${attachment.file_name}`}
                                >
                                    <Download
                                        className="mr-1.5 size-3.5"
                                        aria-hidden="true"
                                    />
                                    Download
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </FormSection>
    );
}