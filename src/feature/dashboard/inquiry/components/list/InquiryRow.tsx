"use client";

import Link from "next/link";
import { Package, Paperclip } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    INQUIRY_SOURCE_LABELS,
    INQUIRY_STATUS_BADGE_CLASSES,
    INQUIRY_STATUS_LABELS,
} from "../../constants/inquiry.constants";
import type {
    InquiryListItemResponse,
    InquiryStatus,
} from "../../types/inquiry.types";
import { InquiryRowActionMenu } from "./InquiryRowActionMenu";

type InquiryRowProps = {
    item: InquiryListItemResponse;
    isMutating: boolean;
    activeActionKey: string | null;
    onUpdateStatus: (inquiryId: string, status: InquiryStatus) => void;
    onUnassign: (inquiryId: string) => void;
    onDelete: (inquiryId: string) => void;
    onRestore: (inquiryId: string) => void;
};

function formatShortDate(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function formatShortId(id: string | null): string {
    if (!id) return "Unassigned";
    return `${id.slice(0, 8)}…`;
}

export function InquiryRow({
    item,
    isMutating,
    activeActionKey,
    onUpdateStatus,
    onUnassign,
    onDelete,
    onRestore,
}: InquiryRowProps) {
    const isRowBusy =
        activeActionKey !== null &&
        activeActionKey.startsWith(`${item.inquiry_id}:`);

    return (
        <tr className="transition-colors hover:bg-black/15">
            <td className="px-4 py-3">
                <Link
                    href={`/dashboard/inquiries/${item.inquiry_id}`}
                    className="font-mono text-[11px] font-medium text-[#e2c387] hover:underline"
                >
                    {item.inquiry_number}
                </Link>
                <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                    {formatShortDate(item.created_at)}
                </div>
            </td>

            <td className="px-4 py-3">
                <div className="font-medium text-[var(--foreground)]">
                    {item.customer_name}
                </div>
                <div className="text-[11px] text-[var(--muted-foreground)]">
                    {item.company_name ? `${item.company_name} · ` : ""}
                    {item.email}
                    {item.country ? ` (${item.country})` : ""}
                </div>
            </td>

            <td className="max-w-[220px] px-4 py-3">
                <div className="truncate text-[var(--foreground)]">
                    {item.subject || "No subject"}
                </div>
                <div className="mt-0.5 flex items-center gap-2.5 text-[11px] text-[var(--muted-foreground)]">
                    <span>{INQUIRY_SOURCE_LABELS[item.source]}</span>
                    <span className="inline-flex items-center gap-1">
                        <Package className="size-3" aria-hidden="true" />
                        {item.item_count}
                    </span>
                    {item.attachment_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                            <Paperclip className="size-3" aria-hidden="true" />
                            {item.attachment_count}
                        </span>
                    )}
                </div>
            </td>

            <td className="px-4 py-3">
                <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                        INQUIRY_STATUS_BADGE_CLASSES[item.status]
                    }`}
                >
                    {INQUIRY_STATUS_LABELS[item.status]}
                </span>
            </td>

            <td className="px-4 py-3 font-mono text-[11px] text-[var(--muted-foreground)]">
                {formatShortId(item.assigned_to)}
            </td>

            <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center justify-end gap-1.5">
                    <Link href={`/dashboard/inquiries/${item.inquiry_id}`}>
                        <Button type="button" variant="outline" size="sm">
                            View
                        </Button>
                    </Link>

                    <InquiryRowActionMenu
                        inquiryId={item.inquiry_id}
                        inquiryNumber={item.inquiry_number}
                        currentStatus={item.status}
                        hasAssignee={Boolean(item.assigned_to)}
                        isMutating={isMutating}
                        isRowBusy={isRowBusy}
                        onUpdateStatus={onUpdateStatus}
                        onUnassign={onUnassign}
                        onDelete={onDelete}
                        onRestore={onRestore}
                    />
                </div>
            </td>
        </tr>
    );
}