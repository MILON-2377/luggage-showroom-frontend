// src/feature/dashboard/quotation/components/versions/QuotationVersionFormModal.tsx
"use client";

import { X } from "lucide-react";

import { Button } from "@/src/components/ui/button";

import type { QuotationVersionResponse } from "../../types/quotation.types";
import { QuotationVersionForm } from "./QuotationVersionForm";

type QuotationVersionFormModalProps = {
    open: boolean;
    quotationId: string;
    mode: "create" | "edit";
    initialVersion?: QuotationVersionResponse | null;
    onClose: () => void;
};

export function QuotationVersionFormModal({
    open,
    quotationId,
    mode,
    initialVersion,
    onClose,
}: QuotationVersionFormModalProps) {
    if (!open) return null;

    const formKey = `${mode}-${initialVersion?.version_id ?? "new"}`;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quotation-version-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4"
        >
            <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                    <h2
                        id="quotation-version-modal-title"
                        className="text-sm font-semibold text-[var(--foreground)]"
                    >
                        {mode === "edit"
                            ? "Edit Current Quotation Version"
                            : "Create New Quotation Version"}
                    </h2>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="px-2"
                    >
                        <X className="size-4" aria-hidden="true" />
                    </Button>
                </div>

                <QuotationVersionForm
                    key={formKey}
                    quotationId={quotationId}
                    mode={mode}
                    initialVersion={initialVersion}
                    onClose={onClose}
                />
            </div>
        </div>
    );
}