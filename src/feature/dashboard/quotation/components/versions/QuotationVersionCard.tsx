// src/feature/dashboard/quotation/components/QuotationVersionCard.tsx
"use client";

import { Download, Pencil } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import type { QuotationVersionResponse } from "../../types/quotation.types";

type QuotationVersionCardProps = {
    version: QuotationVersionResponse;
    isCurrent: boolean;
    isDownloadingPdf: boolean;
    onDownloadPdf: (versionId: string) => void;
    onEditCurrent?: () => void;
};

function formatMoney(amount: string | number, currency: string): string {
    const num = typeof amount === "number" ? amount : Number(amount);
    if (Number.isNaN(num)) return `${currency} ${amount}`;
    return `${currency} ${num.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

function formatDateTime(iso: string): string {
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

export function QuotationVersionCard({
    version,
    isCurrent,
    isDownloadingPdf,
    onDownloadPdf,
    onEditCurrent,
}: QuotationVersionCardProps) {
    return (
        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
                <div className="flex items-center gap-2.5">
                    <span className="font-mono text-sm font-semibold text-[var(--foreground)]">
                        Version {version.version_number}
                    </span>
                    {isCurrent && (
                        <span className="rounded-full border border-[#e2c387]/40 bg-[#e2c387]/15 px-2 py-0.5 text-[10px] font-medium text-[#e2c387]">
                            Current
                        </span>
                    )}
                    <span className="text-xs text-[var(--muted-foreground)]">
                        {formatDateTime(version.created_at)}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    {isCurrent && onEditCurrent && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={onEditCurrent}
                        >
                            <Pencil className="mr-1.5 size-3.5" aria-hidden="true" />
                            Edit Current
                        </Button>
                    )}

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isDownloadingPdf}
                        onClick={() => onDownloadPdf(version.version_id)}
                    >
                        <Download className="mr-1.5 size-3.5" aria-hidden="true" />
                        {isDownloadingPdf ? "Downloading..." : "PDF"}
                    </Button>
                </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                <table className="w-full border-collapse text-left text-xs">
                    <thead>
                        <tr className="border-b border-[var(--border)] bg-black/15 text-[var(--muted-foreground)]">
                            <th className="px-3 py-2 font-medium">Product</th>
                            <th className="px-3 py-2 text-right font-medium">Qty</th>
                            <th className="px-3 py-2 text-right font-medium">
                                Unit Price
                            </th>
                            <th className="px-3 py-2 text-right font-medium">
                                Discount
                            </th>
                            <th className="px-3 py-2 text-right font-medium">
                                Total
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                        {version.items.map((item) => (
                            <tr key={item.item_id}>
                                <td className="px-3 py-2.5">
                                    <div className="font-medium text-[var(--foreground)]">
                                        {item.product_name}
                                    </div>
                                    {item.product_code && (
                                        <div className="font-mono text-[11px] text-[var(--muted-foreground)]">
                                            {item.product_code}
                                        </div>
                                    )}
                                    {item.description && (
                                        <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                                            {item.description}
                                        </p>
                                    )}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono">
                                    {item.quantity}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono">
                                    {formatMoney(item.unit_price, version.currency)}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono">
                                    {formatMoney(
                                        item.discount_amount,
                                        version.currency,
                                    )}
                                </td>
                                <td className="px-3 py-2.5 text-right font-mono font-medium text-[var(--foreground)]">
                                    {formatMoney(
                                        item.total_price,
                                        version.currency,
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 text-xs">
                    {version.payment_terms && (
                        <div>
                            <span className="font-medium text-[var(--foreground)]">
                                Payment Terms:{" "}
                            </span>
                            <span className="text-[var(--muted-foreground)]">
                                {version.payment_terms}
                            </span>
                        </div>
                    )}
                    {version.delivery_terms && (
                        <div>
                            <span className="font-medium text-[var(--foreground)]">
                                Delivery Terms:{" "}
                            </span>
                            <span className="text-[var(--muted-foreground)]">
                                {version.delivery_terms}
                            </span>
                        </div>
                    )}
                    {version.notes && (
                        <div>
                            <span className="font-medium text-[var(--foreground)]">
                                Notes:{" "}
                            </span>
                            <span className="text-[var(--muted-foreground)]">
                                {version.notes}
                            </span>
                        </div>
                    )}
                </div>

                <div className="space-y-1.5 rounded-lg border border-[var(--border)] bg-black/15 p-3 text-xs">
                    <div className="flex justify-between text-[var(--muted-foreground)]">
                        <span>Subtotal</span>
                        <span className="font-mono">
                            {formatMoney(version.subtotal, version.currency)}
                        </span>
                    </div>
                    <div className="flex justify-between text-[var(--muted-foreground)]">
                        <span>Discount</span>
                        <span className="font-mono">
                            -{formatMoney(version.discount_amount, version.currency)}
                        </span>
                    </div>
                    <div className="flex justify-between text-[var(--muted-foreground)]">
                        <span>Shipping</span>
                        <span className="font-mono">
                            {formatMoney(version.shipping_cost, version.currency)}
                        </span>
                    </div>
                    <div className="flex justify-between text-[var(--muted-foreground)]">
                        <span>Tax</span>
                        <span className="font-mono">
                            {formatMoney(version.tax_amount, version.currency)}
                        </span>
                    </div>
                    <div className="flex justify-between border-t border-[var(--border)] pt-1.5 font-semibold text-[#e2c387]">
                        <span>Total</span>
                        <span className="font-mono">
                            {formatMoney(version.total_amount, version.currency)}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}