// src/feature/dashboard/quotation/components/actions/CancelQuotationDialog.tsx
"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { FormField } from "@/src/feature/common/components/form";
import { CatalogErrorState } from "@/src/feature/dashboard/catalog/components/shared";

import { useCancelQuotationMutation } from "../../hooks/useQuotations";
import type { QuotationListItemResponse } from "../../types/quotation.types";

type CancelQuotationDialogProps = {
    quotation: QuotationListItemResponse | null;
    onClose: () => void;
    onSuccess?: () => void;
};

type CancelQuotationFormProps = {
    quotation: QuotationListItemResponse;
    onClose: () => void;
    onSuccess?: () => void;
};

function CancelQuotationForm({
    quotation,
    onClose,
    onSuccess,
}: CancelQuotationFormProps) {
    const [reason, setReason] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const cancelMutation = useCancelQuotationMutation(quotation.quotation_id);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrorMessage(null);

        const trimmed = reason.trim();

        try {
            await cancelMutation.mutateAsync(
                trimmed ? { reason: trimmed } : undefined,
            );
            onSuccess?.();
            onClose();
        } catch (err) {
            setErrorMessage(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to cancel quotation.",
            );
        }
    }

    return (
        <div className="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
                <h2
                    id="cancel-quotation-title"
                    className="text-sm font-semibold text-[var(--foreground)]"
                >
                    Cancel Quotation · {quotation.quotation_number}
                </h2>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    disabled={cancelMutation.isPending}
                    aria-label="Close dialog"
                    className="px-2"
                >
                    <X className="size-4" aria-hidden="true" />
                </Button>
            </div>

            {errorMessage && (
                <CatalogErrorState
                    variant="banner"
                    error={errorMessage}
                    fallbackMessage={errorMessage}
                    className="mb-3"
                />
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <FormField label="Cancellation Reason (Optional)">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            maxLength={1000}
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="Enter reason..."
                        />
                    )}
                </FormField>

                <div className="flex justify-end gap-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={cancelMutation.isPending}
                        onClick={onClose}
                    >
                        Keep Quotation
                    </Button>
                    <Button
                        type="submit"
                        variant="outline"
                        size="sm"
                        disabled={cancelMutation.isPending}
                        className="border-red-500/40 bg-red-500/15 text-red-300 hover:bg-red-500/25"
                    >
                        {cancelMutation.isPending
                            ? "Cancelling..."
                            : "Confirm Cancel"}
                    </Button>
                </div>
            </form>
        </div>
    );
}

export function CancelQuotationDialog({
    quotation,
    onClose,
    onSuccess,
}: CancelQuotationDialogProps) {
    if (!quotation) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-quotation-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
            <CancelQuotationForm
                key={quotation.quotation_id}
                quotation={quotation}
                onClose={onClose}
                onSuccess={onSuccess}
            />
        </div>
    );
}