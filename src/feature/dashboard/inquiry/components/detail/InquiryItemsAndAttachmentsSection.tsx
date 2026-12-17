"use client";

import Link from "next/link";

import { FormSection } from "@/src/feature/common/components/form";

import { INQUIRY_SOURCE_LABELS } from "../../constants/inquiry.constants";
import type {
    InquiryDetailAttachmentResponse,
    InquiryDetailItemResponse,
    InquirySource,
} from "../../types/inquiry.types";
import {
    formatInquiryDateTime,
    formatInquiryTargetPrice,
} from "../../utils/inquiry-detail.formatters.utils";

type InquiryItemsAndAttachmentsSectionProps = {
    source: InquirySource;
    message: string;
    items: InquiryDetailItemResponse[];
    attachments: InquiryDetailAttachmentResponse[];
};

export function InquiryItemsAndAttachmentsSection({
    source,
    message,
    items,
    attachments,
}: InquiryItemsAndAttachmentsSectionProps) {
    return (
        <div className="space-y-6 lg:col-span-2">
            <FormSection
                title="Customer Message"
                description={`Submitted via ${INQUIRY_SOURCE_LABELS[source]}`}
            >
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--foreground)]">
                    {message}
                </p>
            </FormSection>

            <FormSection
                title="Requested Items"
                badge={`${items.length} item${items.length === 1 ? "" : "s"}`}
                description="Products, quantities, and target pricing included in this inquiry."
            >
                {items.length === 0 ? (
                    <p className="text-xs text-[var(--muted-foreground)]">
                        No specific product items attached to this inquiry.
                    </p>
                ) : (
                    <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                        <table className="w-full border-collapse text-left text-xs">
                            <thead>
                                <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                                    <th className="px-3 py-2.5 font-medium">
                                        Product
                                    </th>
                                    <th className="px-3 py-2.5 font-medium">
                                        Code
                                    </th>
                                    <th className="px-3 py-2.5 font-medium">
                                        Qty
                                    </th>
                                    <th className="px-3 py-2.5 font-medium">
                                        Target Price
                                    </th>
                                    <th className="px-3 py-2.5 font-medium">
                                        Specifications
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                {items.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-3 py-2.5 font-medium text-[var(--foreground)]">
                                            {item.product_id ? (
                                                <Link
                                                    href={`/dashboard/catalog/products/${item.product_id}/edit`}
                                                    className="text-[#e2c387] hover:underline"
                                                >
                                                    {item.product_name}
                                                </Link>
                                            ) : (
                                                item.product_name
                                            )}
                                        </td>
                                        <td className="px-3 py-2.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                                            {item.product_code || "—"}
                                        </td>
                                        <td className="px-3 py-2.5 text-[var(--foreground)]">
                                            {item.quantity}
                                        </td>
                                        <td className="px-3 py-2.5 text-[var(--foreground)]">
                                            {formatInquiryTargetPrice(
                                                item.target_price,
                                                item.currency,
                                            )}
                                        </td>
                                        <td className="px-3 py-2.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                                            {item.specifications &&
                                            Object.keys(item.specifications)
                                                .length > 0
                                                ? JSON.stringify(
                                                      item.specifications,
                                                  )
                                                : "—"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </FormSection>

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
                                className="flex items-center justify-between px-3 py-2.5 text-xs"
                            >
                                <div>
                                    <div className="font-medium text-[var(--foreground)]">
                                        {attachment.file_name}
                                    </div>
                                    <div className="font-mono text-[11px] text-[var(--muted-foreground)]">
                                        Asset: {attachment.media_asset_id}
                                    </div>
                                </div>
                                <span className="text-[11px] text-[var(--muted-foreground)]">
                                    {formatInquiryDateTime(
                                        attachment.created_at,
                                    )}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </FormSection>
        </div>
    );
}