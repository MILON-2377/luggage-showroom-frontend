"use client";

import { CheckCircle2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import type { CreatePublicInquiryResponse } from "../types/inquiry.types";

type InquirySuccessCardProps = {
    customerName: string;
    result: CreatePublicInquiryResponse;
    onReset: () => void;
};

export function InquirySuccessCard({
    customerName,
    result,
    onReset,
}: InquirySuccessCardProps) {
    return (
        <div
            role="status"
            aria-live="polite"
            className="border border-[#a58b65]/45 bg-surface p-8 sm:p-10"
        >
            <div className="flex items-start gap-3.5">
                <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-accent"
                    aria-hidden="true"
                />
                <div className="space-y-3">
                    <span className="block text-[9px] tracking-[0.2em] text-accent uppercase">
                        INQUIRY RECEIVED
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-primary">
                        Thank you, {customerName}.
                    </h3>
                    <p className="text-[13px] leading-[1.85] text-secondary">
                        Your inquiry has been logged and assigned to our trade
                        team. Please keep your reference number for follow-up.
                    </p>

                    <div className="inline-block border border-[#a58b65]/40 bg-background px-4 py-2.5">
                        <span className="block text-[9px] tracking-[0.18em] text-secondary uppercase">
                            Reference Number
                        </span>
                        <span className="font-mono text-sm font-semibold text-accent">
                            {result.inquiry_number}
                        </span>
                    </div>

                    <div className="pt-3">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onReset}
                            className="h-auto rounded-none border-border px-5 py-3 text-[11px] font-medium text-primary hover:border-accent hover:text-accent"
                        >
                            Submit Another Inquiry
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}