// src/feature/dashboard/quotation/components/InquiryQuotationsSection.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import {
    QUOTATION_STATUS_BADGE_CLASSES,
    QUOTATION_STATUS_LABELS,
} from "../../constants/quotation.constants";
import { useQuotationsByInquiryQuery } from "../../hooks/useQuotations";
import { formatMoney, formatShortDate } from "../../utils/quotation.format";
import { CreateQuotationModal } from "../index";

type InquiryQuotationsSectionProps = {
    inquiryId: string;
};

export function InquiryQuotationsSection({
    inquiryId,
}: InquiryQuotationsSectionProps) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const quotationsQuery = useQuotationsByInquiryQuery(inquiryId);
    const items = quotationsQuery.data?.items ?? [];

    return (
        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Quotations ({quotationsQuery.data?.total_items ?? 0})
                    </h2>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Quotations issued against this inquiry
                    </p>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsCreateOpen(true)}
                    className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                >
                    <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
                    Create Quotation
                </Button>
            </div>

            {quotationsQuery.isLoading ? (
                <CatalogSkeleton variant="table" rows={3} />
            ) : quotationsQuery.isError ? (
                <CatalogErrorState
                    error={quotationsQuery.error}
                    fallbackMessage="Unable to load inquiry quotations."
                    onRetry={() => void quotationsQuery.refetch()}
                />
            ) : items.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No quotations created for this inquiry yet.
                </p>
            ) : (
                <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                    <table className="w-full border-collapse text-left text-xs">
                        <thead>
                            <tr className="border-b border-[var(--border)] bg-black/15 text-[var(--muted-foreground)]">
                                <th className="px-3 py-2 font-medium">
                                    Quotation #
                                </th>
                                <th className="px-3 py-2 font-medium">Status</th>
                                <th className="px-3 py-2 font-medium">Version</th>
                                <th className="px-3 py-2 font-medium">Total</th>
                                <th className="px-3 py-2 font-medium">
                                    Valid Until
                                </th>
                                <th className="px-3 py-2 text-right font-medium">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)]">
                            {items.map((item) => (
                                <tr key={item.quotation_id}>
                                    <td className="px-3 py-2 font-mono text-[11px] font-medium text-[#e2c387]">
                                        <Link
                                            href={`/dashboard/quotations/${item.quotation_id}`}
                                            className="hover:underline"
                                        >
                                            {item.quotation_number}
                                        </Link>
                                    </td>
                                    <td className="px-3 py-2">
                                        <span
                                            className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                                                QUOTATION_STATUS_BADGE_CLASSES[
                                                    item.status
                                                ]
                                            }`}
                                        >
                                            {
                                                QUOTATION_STATUS_LABELS[
                                                    item.status
                                                ]
                                            }
                                        </span>
                                    </td>
                                    <td className="px-3 py-2 font-mono text-[var(--muted-foreground)]">
                                        {item.current_version_number !== null
                                            ? `v${item.current_version_number}`
                                            : "—"}
                                    </td>
                                    <td className="px-3 py-2 font-mono">
                                        {formatMoney(
                                            item.total_amount,
                                            item.currency,
                                        )}
                                    </td>
                                    <td className="px-3 py-2 text-[var(--muted-foreground)]">
                                        {formatShortDate(item.valid_until)}
                                    </td>
                                    <td className="px-3 py-2 text-right">
                                        <Link
                                            href={`/dashboard/quotations/${item.quotation_id}`}
                                        >
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                            >
                                                Open
                                            </Button>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <CreateQuotationModal
                open={isCreateOpen}
                defaultInquiryId={inquiryId}
                onClose={() => setIsCreateOpen(false)}
            />
        </div>
    );
}