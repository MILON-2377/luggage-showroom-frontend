"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { FormField } from "@/src/feature/common/components/form";
import { CatalogErrorState } from "@/src/feature/dashboard/catalog/components/shared";

import { useExtendQuotationValidityMutation } from "../../hooks/useQuotations";
import type { QuotationListItemResponse } from "../../types/quotation.types";

type ExtendValidityDialogProps = {
    quotation: QuotationListItemResponse | null;
    onClose: () => void;
    onSuccess?: () => void;
};

type ExtendValidityModalProps = {
    quotation: QuotationListItemResponse;
    onClose: () => void;
    onSuccess?: () => void;
};

function ExtendValidityModal({
    quotation,
    onClose,
    onSuccess,
}: ExtendValidityModalProps) {
    const [validUntilDate, setValidUntilDate] = useState<string>(
        quotation.valid_until ? quotation.valid_until.slice(0, 10) : "",
    );
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const extendMutation = useExtendQuotationValidityMutation(
        quotation.quotation_id,
    );

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrorMessage(null);

        if (!validUntilDate) {
            setErrorMessage("Please select a new expiration date.");
            return;
        }

        try {
            await extendMutation.mutateAsync({
                valid_until: `${validUntilDate}T23:59:59Z`,
            });
            onSuccess?.();
            onClose();
        } catch (err) {
            setErrorMessage(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to extend validity.",
            );
        }
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="extend-validity-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
            <div className="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                    <h2
                        id="extend-validity-title"
                        className="text-sm font-semibold text-[var(--foreground)]"
                    >
                        Extend Validity · {quotation.quotation_number}
                    </h2>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        disabled={extendMutation.isPending}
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
                    <FormField label="New Valid Until Date">
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                type="date"
                                required
                                value={validUntilDate}
                                onChange={(e) =>
                                    setValidUntilDate(e.target.value)
                                }
                            />
                        )}
                    </FormField>

                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            disabled={extendMutation.isPending}
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="outline"
                            size="sm"
                            disabled={extendMutation.isPending}
                            className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                        >
                            {extendMutation.isPending ? "Saving..." : "Save"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export function ExtendValidityDialog({
    quotation,
    onClose,
    onSuccess,
}: ExtendValidityDialogProps) {
    if (!quotation) return null;

    return (
        <ExtendValidityModal
            key={`${quotation.quotation_id}:${quotation.valid_until ?? ""}`}
            quotation={quotation}
            onClose={onClose}
            onSuccess={onSuccess}
        />
    );
}