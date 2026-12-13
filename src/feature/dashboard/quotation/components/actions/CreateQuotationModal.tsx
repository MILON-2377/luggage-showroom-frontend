"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { FormField, FormSection } from "@/src/feature/common/components/form";
import { CatalogErrorState } from "@/src/feature/dashboard/catalog/components/shared";

import { useCreateQuotationMutation } from "../../hooks/useQuotations";
import type { CreateQuotationResponse } from "../../types/quotation.types";

type CreateQuotationModalProps = {
    open: boolean;
    defaultInquiryId?: string;
    onClose: () => void;
    onCreated?: (created: CreateQuotationResponse) => void;
};

const UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function CreateQuotationModal({
    open,
    defaultInquiryId = "",
    onClose,
    onCreated,
}: CreateQuotationModalProps) {
    const [inquiryId, setInquiryId] = useState<string>(defaultInquiryId);
    const [validUntilDate, setValidUntilDate] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const createMutation = useCreateQuotationMutation();

    if (!open) return null;

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrorMessage(null);

        const trimmedInquiryId = inquiryId.trim();
        if (!UUID_REGEX.test(trimmedInquiryId)) {
            setErrorMessage("Please enter a valid Inquiry UUID.");
            return;
        }

        const validUntilIso = validUntilDate
            ? `${validUntilDate}T23:59:59Z`
            : null;

        try {
            const created = await createMutation.mutateAsync({
                inquiry_id: trimmedInquiryId,
                valid_until: validUntilIso,
            });
            setInquiryId("");
            setValidUntilDate("");
            onCreated?.(created);
            onClose();
        } catch (err) {
            setErrorMessage(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to create quotation.",
            );
        }
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-quotation-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
            <div className="w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                    <h2
                        id="create-quotation-modal-title"
                        className="text-sm font-semibold text-[var(--foreground)]"
                    >
                        Create Quotation
                    </h2>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        disabled={createMutation.isPending}
                        aria-label="Close modal"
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
                        className="mb-4"
                    />
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <FormSection
                        title="Quotation Source"
                        description="Link a customer inquiry and optionally set an expiration date."
                    >
                        <div className="space-y-4">
                            <FormField label="Inquiry UUID">
                                {(fieldProps) => (
                                    <Input
                                        {...fieldProps}
                                        required
                                        value={inquiryId}
                                        onChange={(e) =>
                                            setInquiryId(e.target.value)
                                        }
                                        placeholder="00000000-0000-0000-0000-000000000000"
                                        className="font-mono text-xs"
                                    />
                                )}
                            </FormField>

                            <FormField label="Valid Until (Optional)">
                                {(fieldProps) => (
                                    <Input
                                        {...fieldProps}
                                        type="date"
                                        value={validUntilDate}
                                        onChange={(e) =>
                                            setValidUntilDate(e.target.value)
                                        }
                                    />
                                )}
                            </FormField>
                        </div>
                    </FormSection>

                    <div className="flex items-center justify-end gap-2 pt-2">
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            disabled={createMutation.isPending}
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="outline"
                            size="sm"
                            disabled={createMutation.isPending}
                            className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                        >
                            {createMutation.isPending
                                ? "Creating..."
                                : "Create Quotation"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}