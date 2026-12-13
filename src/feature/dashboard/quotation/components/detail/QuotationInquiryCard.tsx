// src/feature/dashboard/quotation/components/QuotationInquiryCard.tsx
"use client";

import Link from "next/link";
import { Building2, Globe, Mail, Phone, User } from "lucide-react";

import type { QuotationInquiryResponse } from "../../types/quotation.types";

type QuotationInquiryCardProps = {
    inquiry: QuotationInquiryResponse;
};

export function QuotationInquiryCard({ inquiry }: QuotationInquiryCardProps) {
    return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Linked Inquiry
                    </h2>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Customer contact and original request details
                    </p>
                </div>

                <Link
                    href={`/dashboard/inquiries/${inquiry.inquiry_id}`}
                    className="font-mono text-xs font-medium text-[#e2c387] hover:underline"
                >
                    {inquiry.inquiry_number}
                </Link>
            </div>

            <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex items-center gap-2 text-[var(--foreground)]">
                    <User
                        className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                        aria-hidden="true"
                    />
                    <span>{inquiry.customer_name}</span>
                </div>

                <div className="flex items-center gap-2 text-[var(--foreground)]">
                    <Mail
                        className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                        aria-hidden="true"
                    />
                    <span className="truncate">{inquiry.email}</span>
                </div>

                {inquiry.company_name && (
                    <div className="flex items-center gap-2 text-[var(--foreground)]">
                        <Building2
                            className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                            aria-hidden="true"
                        />
                        <span>{inquiry.company_name}</span>
                    </div>
                )}

                {inquiry.phone && (
                    <div className="flex items-center gap-2 text-[var(--foreground)]">
                        <Phone
                            className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                            aria-hidden="true"
                        />
                        <span>{inquiry.phone}</span>
                    </div>
                )}

                {inquiry.country && (
                    <div className="flex items-center gap-2 text-[var(--foreground)]">
                        <Globe
                            className="size-3.5 shrink-0 text-[var(--muted-foreground)]"
                            aria-hidden="true"
                        />
                        <span>{inquiry.country}</span>
                    </div>
                )}
            </div>

            {(inquiry.subject || inquiry.message) && (
                <div className="mt-4 rounded-lg border border-[var(--border)] bg-black/15 p-3 text-xs">
                    {inquiry.subject && (
                        <div className="font-medium text-[var(--foreground)]">
                            {inquiry.subject}
                        </div>
                    )}
                    <p className="mt-1 whitespace-pre-wrap text-[var(--muted-foreground)]">
                        {inquiry.message}
                    </p>
                </div>
            )}
        </div>
    );
}