"use client";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { FormField } from "@/src/feature/common/components/form";

import type { PublicInquiryItemFormValues } from "../schemas/inquiry.schema";

const MAX_INQUIRY_ITEMS = 50;

type InquiryItemsSectionProps = {
    items: PublicInquiryItemFormValues[];
    fieldErrors: Record<string, string>;
    onAddItem: () => void;
    onRemoveItem: (index: number) => void;
    onItemChange: <K extends keyof PublicInquiryItemFormValues>(
        index: number,
        field: K,
        value: PublicInquiryItemFormValues[K],
    ) => void;
};

export function InquiryItemsSection({
    items,
    fieldErrors,
    onAddItem,
    onRemoveItem,
    onItemChange,
}: InquiryItemsSectionProps) {
    return (
        <div className="space-y-3 border-t border-border pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <span className="block text-xs font-medium text-primary">
                        Product Items (Optional)
                    </span>
                    <span className="block text-[11px] text-secondary">
                        Add specific styles, quantities, or target pricing for a faster quote.
                    </span>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onAddItem}
                    disabled={items.length >= MAX_INQUIRY_ITEMS}
                    className="border-[#a58b65]/45 text-xs text-accent hover:bg-[#a58b65]/10"
                >
                    <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
                    Add Product
                </Button>
            </div>

            {items.length > 0 && (
                <div className="space-y-3">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="space-y-3 border border-border bg-background/60 p-4"
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-[11px] text-accent">
                                    Item #{index + 1}
                                    {item.product_id ? " • Catalog Linked" : ""}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => onRemoveItem(index)}
                                    className="inline-flex items-center gap-1 text-[11px] text-secondary hover:text-red-400"
                                    aria-label={`Remove item ${index + 1}`}
                                >
                                    <Trash2 className="size-3.5" aria-hidden="true" />
                                    Remove
                                </button>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-12">
                                <div className="sm:col-span-6">
                                    <FormField
                                        label="Product Name / Style"
                                        required={!item.product_id}
                                        error={
                                            fieldErrors[
                                            `items.${index}.product_name`
                                            ]
                                        }
                                    >
                                        {(fieldProps) => (
                                            <Input
                                                {...fieldProps}
                                                value={item.product_name ?? ""}
                                                onChange={(e) =>
                                                    onItemChange(
                                                        index,
                                                        "product_name",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Style name or SKU"
                                            />
                                        )}
                                    </FormField>
                                </div>

                                <div className="sm:col-span-2">
                                    <FormField
                                        label="Qty"
                                        required
                                        error={
                                            fieldErrors[`items.${index}.quantity`]
                                        }
                                    >
                                        {(fieldProps) => (
                                            <Input
                                                {...fieldProps}
                                                type="number"
                                                min={1}
                                                max={1000000}
                                                value={item.quantity}
                                                onChange={(e) =>
                                                    onItemChange(
                                                        index,
                                                        "quantity",
                                                        Number(e.target.value) || 1,
                                                    )
                                                }
                                            />
                                        )}
                                    </FormField>
                                </div>

                                <div className="sm:col-span-2">
                                    <FormField
                                        label="Target Price"
                                        error={
                                            fieldErrors[
                                            `items.${index}.target_price`
                                            ]
                                        }
                                    >
                                        {(fieldProps) => (
                                            <Input
                                                {...fieldProps}
                                                value={item.target_price ?? ""}
                                                onChange={(e) =>
                                                    onItemChange(
                                                        index,
                                                        "target_price",
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="0.00"
                                            />
                                        )}
                                    </FormField>
                                </div>

                                <div className="sm:col-span-2">
                                    <FormField
                                        label="Currency"
                                        error={
                                            fieldErrors[`items.${index}.currency`]
                                        }
                                    >
                                        {(fieldProps) => (
                                            <Input
                                                {...fieldProps}
                                                maxLength={3}
                                                value={item.currency ?? ""}
                                                onChange={(e) =>
                                                    onItemChange(
                                                        index,
                                                        "currency",
                                                        e.target.value.toUpperCase(),
                                                    )
                                                }
                                                placeholder="USD"
                                            />
                                        )}
                                    </FormField>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}