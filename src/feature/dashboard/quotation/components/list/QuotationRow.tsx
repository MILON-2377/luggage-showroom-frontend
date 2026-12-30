"use client";

import Link from "next/link";

import { Button } from "@/src/components/ui/button";

import {
    QUOTATION_STATUS_BADGE_CLASSES,
    QUOTATION_STATUS_LABELS,
} from "../../constants/quotation.constants";
import type { QuotationListItemResponse } from "../../types/quotation.types";
import { QuotationRowMenu } from "../index";

type QuotationRowProps = {
    item: QuotationListItemResponse;
    isMutating: boolean;
    activeActionKey: string | null;
    onSend: (quotationId: string) => void;
    onExtendValidity: (item: QuotationListItemResponse) => void;
    onCancel: (item: QuotationListItemResponse) => void;
    onDelete: (quotationId: string) => void;
    onRestore: (quotationId: string) => void;
};

function formatShortDate(iso: string | null): string {
    if (!iso) return "—";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function formatMoney(
    amount: string | number | null,
    currency: string | null,
): string {
    if (amount === null || amount === undefined) return "—";
    const num = typeof amount === "number" ? amount : Number(amount);
    if (Number.isNaN(num)) return String(amount);
    const formatted = num.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    return currency ? `${currency} ${formatted}` : formatted;
}

export function QuotationRow({
    item,
    isMutating,
    activeActionKey,
    onSend,
    onExtendValidity,
    onCancel,
    onDelete,
    onRestore,
}: QuotationRowProps) {
    const isRowBusy =
        activeActionKey !== null &&
        activeActionKey.startsWith(`${item.quotation_id}:`);

    return (
        <tr className="transition-colors hover:bg-black/15">
            <td className="px-4 py-3">
                <Link
                    href={`/dashboard/quotations/${item.quotation_id}`}
                    className="font-mono text-[11px] font-medium text-[#e2c387] hover:underline"
                >
                    {item.quotation_number}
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
                    <span className="font-mono">{item.inquiry_number}</span>
                </div>
            </td>

            <td className="px-4 py-3">
                <div className="font-mono text-xs font-medium text-[var(--foreground)]">
                    {formatMoney(item.total_amount, item.currency)}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                    {item.current_version_number !== null
                        ? `v${item.current_version_number}`
                        : "No version"}
                    {" · Valid: "}
                    {formatShortDate(item.valid_until)}
                </div>
            </td>

            <td className="px-4 py-3">
                <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                        QUOTATION_STATUS_BADGE_CLASSES[item.status]
                    }`}
                >
                    {QUOTATION_STATUS_LABELS[item.status]}
                </span>
                {item.deleted_at && (
                    <span className="ml-1.5 inline-flex rounded-full border border-red-500/30 bg-red-500/15 px-2 py-0.5 text-[10px] font-medium text-red-300">
                        Deleted
                    </span>
                )}
            </td>

            <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center justify-end gap-1.5">
                    <Link href={`/dashboard/quotations/${item.quotation_id}`}>
                        <Button type="button" variant="outline" size="sm">
                            View
                        </Button>
                    </Link>

                    <QuotationRowMenu
                        item={item}
                        isMutating={isMutating}
                        isRowBusy={isRowBusy}
                        onSend={onSend}
                        onExtendValidity={onExtendValidity}
                        onCancel={onCancel}
                        onDelete={onDelete}
                        onRestore={onRestore}
                    />
                </div>
            </td>
        </tr>
    );
}