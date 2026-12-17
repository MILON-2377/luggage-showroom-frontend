"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import {
    INQUIRY_STATUS_BADGE_CLASSES,
    INQUIRY_STATUS_LABELS,
} from "../../constants/inquiry.constants";
import type { InquiryStatus } from "../../types/inquiry.types";

type InquiryDetailHeaderProps = {
    inquiryNumber: string;
    subject: string | null;
    status: InquiryStatus;
    isMutating: boolean;
    onRestore: () => Promise<void>;
    onDelete: () => Promise<void>;
};

export function InquiryDetailHeader({
    inquiryNumber,
    subject,
    status,
    isMutating,
    onRestore,
    onDelete,
}: InquiryDetailHeaderProps) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                    <Link href="/dashboard/inquiries">
                        <Button type="button" variant="ghost" size="sm">
                            <ArrowLeft
                                className="mr-1.5 size-4"
                                aria-hidden="true"
                            />
                            Inquiries
                        </Button>
                    </Link>
                    <span className="font-mono text-sm font-semibold text-[#e2c387]">
                        {inquiryNumber}
                    </span>
                    <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                            INQUIRY_STATUS_BADGE_CLASSES[status]
                        }`}
                    >
                        {INQUIRY_STATUS_LABELS[status]}
                    </span>
                </div>
                <h1 className="text-lg font-semibold text-[var(--foreground)]">
                    {subject || "Customer Inquiry"}
                </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isMutating}
                    onClick={() => {
                        void onRestore();
                    }}
                >
                    <RotateCcw className="mr-1.5 size-3.5" aria-hidden="true" />
                    Restore
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isMutating}
                    onClick={() => {
                        void onDelete();
                    }}
                    className="text-red-400 hover:text-red-300"
                >
                    <Trash2 className="mr-1.5 size-3.5" aria-hidden="true" />
                    Delete
                </Button>
            </div>
        </div>
    );
}