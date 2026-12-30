// src/feature/dashboard/quotation/components/QuotationDetailHeader.tsx
"use client";

import Link from "next/link";
import {
    ArrowLeft,
    Ban,
    CalendarPlus,
    FilePlus2,
    Send,
    Trash2,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";

import {
    QUOTATION_STATUS_BADGE_CLASSES,
    QUOTATION_STATUS_LABELS,
} from "../../constants/quotation.constants";
import type { QuotationDetailResponse } from "../../types/quotation.types";

type QuotationDetailHeaderProps = {
    quotation: QuotationDetailResponse;
    isMutating: boolean;
    onSend: () => void;
    onOpenCreateVersion: () => void;
    onOpenExtendValidity: () => void;
    onOpenCancel: () => void;
    onDelete: () => void;
};

function formatDateTime(iso: string | null): string {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export function QuotationDetailHeader({
    quotation,
    isMutating,
    onSend,
    onOpenCreateVersion,
    onOpenExtendValidity,
    onOpenCancel,
    onDelete,
}: QuotationDetailHeaderProps) {
    const canSend =
        quotation.status === "draft" && quotation.current_version !== null;
    const canCancel =
        quotation.status !== "cancelled" && quotation.status !== "accepted";

    return (
        <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                    <Link href="/dashboard/quotations">
                        <Button type="button" variant="ghost" size="sm" className="px-2">
                            <ArrowLeft className="size-4" aria-hidden="true" />
                        </Button>
                    </Link>

                    <h1 className="font-mono text-base font-semibold text-[#e2c387]">
                        {quotation.quotation_number}
                    </h1>

                    <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${QUOTATION_STATUS_BADGE_CLASSES[quotation.status]
                            }`}
                    >
                        {QUOTATION_STATUS_LABELS[quotation.status]}
                    </span>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted-foreground)]">
                    <span>
                        Inquiry:{" "}
                        <Link
                            href={`/dashboard/inquiries/${quotation.inquiry.inquiry_id}`}
                            className="font-mono text-[var(--foreground)] hover:text-[#e2c387] hover:underline"
                        >
                            {quotation.inquiry.inquiry_number}
                        </Link>
                    </span>
                    <span>
                        Valid Until:{" "}
                        <span className="text-[var(--foreground)]">
                            {formatDateTime(quotation.valid_until)}
                        </span>
                    </span>
                    <span>
                        Updated:{" "}
                        <span className="text-[var(--foreground)]">
                            {formatDateTime(quotation.updated_at)}
                        </span>
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isMutating}
                    onClick={onOpenCreateVersion}
                >
                    <FilePlus2 className="mr-1.5 size-3.5" aria-hidden="true" />
                    New Version
                </Button>

                {canSend && (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isMutating}
                        onClick={onSend}
                        className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                    >
                        <Send className="mr-1.5 size-3.5" aria-hidden="true" />
                        Send Quotation
                    </Button>
                )}

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isMutating}
                    onClick={onOpenExtendValidity}
                >
                    <CalendarPlus className="mr-1.5 size-3.5" aria-hidden="true" />
                    Extend Validity
                </Button>

                {canCancel && (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isMutating}
                        onClick={onOpenCancel}
                        className="border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
                    >
                        <Ban className="mr-1.5 size-3.5" aria-hidden="true" />
                        Cancel
                    </Button>
                )}

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isMutating}
                    onClick={onDelete}
                    className="border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20"
                >
                    <Trash2 className="mr-1.5 size-3.5" aria-hidden="true" />
                    Delete
                </Button>
            </div>
        </div>
    );
}