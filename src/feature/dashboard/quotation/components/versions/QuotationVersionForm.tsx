// src/feature/dashboard/quotation/components/versions/QuotationVersionForm.tsx
"use client";

import { useState } from "react";

import { Button } from "@/src/components/ui/button";
import { CatalogErrorState } from "@/src/feature/dashboard/catalog/components/shared";

import {
    useCreateQuotationVersionMutation,
    useUpdateCurrentQuotationVersionMutation,
} from "../../hooks/useQuotations";
import type {
    CreateQuotationVersionRequest,
    QuotationVersionResponse,
} from "../../types/quotation.types";
import type { VersionItemDraft } from "./QuotationVersionItemFields";
import { QuotationVersionItemsSection } from "./QuotationVersionItemsSection";
import {
    QuotationVersionPricingFields,
    type QuotationVersionPricingValues,
} from "./QuotationVersionPricingFields";

type QuotationVersionFormProps = {
    quotationId: string;
    mode: "create" | "edit";
    initialVersion?: QuotationVersionResponse | null;
    onClose: () => void;
};

function createEmptyItem(): VersionItemDraft {
    return {
        product_id: "",
        product_variant_id: "",
        product_name: "",
        product_code: "",
        description: "",
        quantity: "1",
        unit_price: "0.00",
        discount_amount: "0.00",
    };
}

function mapVersionToDraftItems(
    version?: QuotationVersionResponse | null,
): VersionItemDraft[] {
    if (!version || version.items.length === 0) {
        return [createEmptyItem()];
    }
    return version.items.map((item) => ({
        product_id: item.product_id ?? "",
        product_variant_id: item.product_variant_id ?? "",
        product_name: item.product_name,
        product_code: item.product_code ?? "",
        description: item.description ?? "",
        quantity: String(item.quantity),
        unit_price: String(item.unit_price),
        discount_amount: String(item.discount_amount),
    }));
}

export function QuotationVersionForm({
    quotationId,
    mode,
    initialVersion,
    onClose,
}: QuotationVersionFormProps) {
    const [pricing, setPricing] = useState<QuotationVersionPricingValues>({
        currency: initialVersion?.currency ?? "USD",
        discountAmount: String(initialVersion?.discount_amount ?? "0.00"),
        shippingCost: String(initialVersion?.shipping_cost ?? "0.00"),
        taxAmount: String(initialVersion?.tax_amount ?? "0.00"),
        paymentTerms: initialVersion?.payment_terms ?? "",
        deliveryTerms: initialVersion?.delivery_terms ?? "",
        notes: initialVersion?.notes ?? "",
    });
    const [items, setItems] = useState<VersionItemDraft[]>(() =>
        mapVersionToDraftItems(initialVersion),
    );
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const createVersionMutation = useCreateQuotationVersionMutation(quotationId);
    const updateVersionMutation =
        useUpdateCurrentQuotationVersionMutation(quotationId);

    const isPending =
        createVersionMutation.isPending || updateVersionMutation.isPending;

    function handlePricingChange(
        patch: Partial<QuotationVersionPricingValues>,
    ) {
        setPricing((prev) => ({ ...prev, ...patch }));
    }

    function handleAddItem() {
        setItems((prev) => [...prev, createEmptyItem()]);
    }

    function handleItemChange(index: number, patch: Partial<VersionItemDraft>) {
        setItems((prev) =>
            prev.map((item, idx) =>
                idx === index ? { ...item, ...patch } : item,
            ),
        );
    }

    function handleRemoveItem(index: number) {
        setItems((prev) => prev.filter((_, idx) => idx !== index));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErrorMessage(null);

        const normalizedCurrency = pricing.currency.trim().toUpperCase();
        if (!/^[A-Z]{3}$/.test(normalizedCurrency)) {
            setErrorMessage("Currency must be a 3-letter ISO code (e.g. USD).");
            return;
        }

        const payload: CreateQuotationVersionRequest = {
            currency: normalizedCurrency,
            discount_amount: pricing.discountAmount || "0.00",
            shipping_cost: pricing.shippingCost || "0.00",
            tax_amount: pricing.taxAmount || "0.00",
            payment_terms: pricing.paymentTerms.trim() || null,
            delivery_terms: pricing.deliveryTerms.trim() || null,
            notes: pricing.notes.trim() || null,
            items: items.map((item) => ({
                product_id: item.product_id.trim() || null,
                product_variant_id: item.product_variant_id.trim() || null,
                product_name: item.product_name.trim(),
                product_code: item.product_code.trim() || null,
                description: item.description.trim() || null,
                quantity: Math.max(1, Math.trunc(Number(item.quantity) || 1)),
                unit_price: item.unit_price || "0.00",
                discount_amount: item.discount_amount || "0.00",
            })),
        };

        try {
            if (mode === "edit") {
                await updateVersionMutation.mutateAsync(payload);
            } else {
                await createVersionMutation.mutateAsync(payload);
            }
            onClose();
        } catch (err) {
            setErrorMessage(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to save quotation version.",
            );
        }
    }

    return (
        <>
            {errorMessage && (
                <CatalogErrorState
                    variant="banner"
                    error={errorMessage}
                    fallbackMessage={errorMessage}
                    className="mb-4"
                />
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <QuotationVersionPricingFields
                    values={pricing}
                    onChange={handlePricingChange}
                />

                <QuotationVersionItemsSection
                    items={items}
                    onAddItem={handleAddItem}
                    onChangeItem={handleItemChange}
                    onRemoveItem={handleRemoveItem}
                />

                <div className="flex justify-end gap-2 pt-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={isPending}
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="outline"
                        size="sm"
                        disabled={isPending}
                        className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                    >
                        {isPending
                            ? "Saving..."
                            : mode === "edit"
                              ? "Update Version"
                              : "Create Version"}
                    </Button>
                </div>
            </form>
        </>
    );
}