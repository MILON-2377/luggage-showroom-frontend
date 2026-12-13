// src/feature/dashboard/quotation/components/versions/QuotationVersionItemsSection.tsx
"use client";

import { Plus } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { FormSection } from "@/src/feature/common/components/form";

import {
    QuotationVersionItemFields,
    type VersionItemDraft,
} from "./QuotationVersionItemFields";

type QuotationVersionItemsSectionProps = {
    items: VersionItemDraft[];
    onAddItem: () => void;
    onChangeItem: (index: number, patch: Partial<VersionItemDraft>) => void;
    onRemoveItem: (index: number) => void;
};

export function QuotationVersionItemsSection({
    items,
    onAddItem,
    onChangeItem,
    onRemoveItem,
}: QuotationVersionItemsSectionProps) {
    return (
        <FormSection
            title="Line Items"
            description="Add at least one product line item."
            action={
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={items.length >= 200}
                    onClick={onAddItem}
                >
                    <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
                    Add Item
                </Button>
            }
        >
            <div className="space-y-3">
                {items.map((item, idx) => (
                    <QuotationVersionItemFields
                        key={idx}
                        index={idx}
                        item={item}
                        canRemove={items.length > 1}
                        onChange={onChangeItem}
                        onRemove={onRemoveItem}
                    />
                ))}
            </div>
        </FormSection>
    );
}