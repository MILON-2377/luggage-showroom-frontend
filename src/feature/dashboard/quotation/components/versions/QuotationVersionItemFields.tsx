// src/feature/dashboard/quotation/components/QuotationVersionItemFields.tsx
"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { FormField } from "@/src/feature/common/components/form";

export type VersionItemDraft = {
    product_id: string;
    product_variant_id: string;
    product_name: string;
    product_code: string;
    description: string;
    quantity: string;
    unit_price: string;
    discount_amount: string;
};

type QuotationVersionItemFieldsProps = {
    index: number;
    item: VersionItemDraft;
    canRemove: boolean;
    onChange: (index: number, patch: Partial<VersionItemDraft>) => void;
    onRemove: (index: number) => void;
};

export function QuotationVersionItemFields({
    index,
    item,
    canRemove,
    onChange,
    onRemove,
}: QuotationVersionItemFieldsProps) {
    return (
        <div className="space-y-3 rounded-lg border border-[var(--border)] bg-black/15 p-3.5">
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--foreground)]">
                    Item #{index + 1}
                </span>

                {canRemove && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onRemove(index)}
                        className="h-7 px-2 text-red-400 hover:text-red-300"
                    >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                    </Button>
                )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <FormField label="Product Name" className="sm:col-span-2">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            required
                            maxLength={255}
                            value={item.product_name}
                            onChange={(e) =>
                                onChange(index, { product_name: e.target.value })
                            }
                            placeholder="Product name"
                        />
                    )}
                </FormField>

                <FormField label="Product Code">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            maxLength={100}
                            value={item.product_code}
                            onChange={(e) =>
                                onChange(index, { product_code: e.target.value })
                            }
                            placeholder="SKU / Code"
                        />
                    )}
                </FormField>

                <FormField label="Quantity">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            type="number"
                            required
                            min={1}
                            value={item.quantity}
                            onChange={(e) =>
                                onChange(index, { quantity: e.target.value })
                            }
                        />
                    )}
                </FormField>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <FormField label="Unit Price">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            type="number"
                            step="0.01"
                            min="0"
                            required
                            value={item.unit_price}
                            onChange={(e) =>
                                onChange(index, { unit_price: e.target.value })
                            }
                        />
                    )}
                </FormField>

                <FormField label="Discount Amount">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            type="number"
                            step="0.01"
                            min="0"
                            value={item.discount_amount}
                            onChange={(e) =>
                                onChange(index, {
                                    discount_amount: e.target.value,
                                })
                            }
                        />
                    )}
                </FormField>

                <FormField label="Product UUID (Optional)">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            value={item.product_id}
                            onChange={(e) =>
                                onChange(index, { product_id: e.target.value })
                            }
                            placeholder="UUID"
                            className="font-mono text-xs"
                        />
                    )}
                </FormField>

                <FormField label="Variant UUID (Optional)">
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            value={item.product_variant_id}
                            onChange={(e) =>
                                onChange(index, {
                                    product_variant_id: e.target.value,
                                })
                            }
                            placeholder="UUID"
                            className="font-mono text-xs"
                        />
                    )}
                </FormField>
            </div>

            <FormField label="Description (Optional)">
                {(fieldProps) => (
                    <Input
                        {...fieldProps}
                        maxLength={5000}
                        value={item.description}
                        onChange={(e) =>
                            onChange(index, { description: e.target.value })
                        }
                        placeholder="Line item notes or specs summary..."
                    />
                )}
            </FormField>
        </div>
    );
}