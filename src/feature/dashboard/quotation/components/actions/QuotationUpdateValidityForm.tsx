// src/feature/dashboard/quotation/components/QuotationUpdateValidityForm.tsx
"use client";

import { useState } from "react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { FormField } from "@/src/feature/common/components/form";
import { CatalogErrorState } from "@/src/feature/dashboard/catalog/components/shared";

import { useUpdateQuotationMutation } from "../../hooks/useQuotations";

type QuotationUpdateValidityFormProps = {
    quotationId: string;
    currentValidUntil: string | null;
};

type QuotationUpdateValidityFormInnerProps = {
    quotationId: string;
    currentValidUntil: string | null;
};

function QuotationUpdateValidityFormInner({
    quotationId,
    currentValidUntil,
}: QuotationUpdateValidityFormInnerProps) {
    const [validUntilDate, setValidUntilDate] = useState<string>(
        currentValidUntil ? currentValidUntil.slice(0, 10) : "",
    );
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [savedMessage, setSavedMessage] = useState<string | null>(null);

    const updateMutation = useUpdateQuotationMutation(quotationId);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrorMessage(null);
        setSavedMessage(null);

        if (!validUntilDate) {
            setErrorMessage("Please select a valid-until date.");
            return;
        }

        try {
            await updateMutation.mutateAsync({
                valid_until: `${validUntilDate}T23:59:59Z`,
            });
            setSavedMessage("Validity date updated.");
        } catch (err) {
            setErrorMessage(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to update validity date.",
            );
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
        >
            <div>
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                    Draft Expiration Date
                </h2>
                <p className="text-xs text-[var(--muted-foreground)]">
                    Directly set the validity date on this quotation.
                </p>
            </div>

            {errorMessage && (
                <CatalogErrorState
                    variant="banner"
                    error={errorMessage}
                    fallbackMessage={errorMessage}
                />
            )}

            {savedMessage && (
                <p className="text-xs text-emerald-400">{savedMessage}</p>
            )}

            <div className="flex flex-wrap items-end gap-3">
                <FormField label="Valid Until" className="min-w-[200px]">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            type="date"
                            required
                            value={validUntilDate}
                            onChange={(e) => {
                                setSavedMessage(null);
                                setValidUntilDate(e.target.value);
                            }}
                        />
                    )}
                </FormField>

                <Button
                    type="submit"
                    variant="outline"
                    size="sm"
                    disabled={updateMutation.isPending}
                >
                    {updateMutation.isPending ? "Updating..." : "Update Date"}
                </Button>
            </div>
        </form>
    );
}

export function QuotationUpdateValidityForm({
    quotationId,
    currentValidUntil,
}: QuotationUpdateValidityFormProps) {
    return (
        <QuotationUpdateValidityFormInner
            key={`${quotationId}:${currentValidUntil ?? ""}`}
            quotationId={quotationId}
            currentValidUntil={currentValidUntil}
        />
    );
}