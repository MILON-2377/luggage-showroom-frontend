"use client";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { FormSelect, type SelectOption } from "@/src/feature/common/components";

import type { VariantDraftRow } from "../product-form.types";
import type { ProductStatus } from "../../../types/product.types";

type ProductVariantsSectionProps = {
    rows: VariantDraftRow[];
    onAddRow: () => void;
    onUpdateRow: (
        key: string,
        patch: Partial<Omit<VariantDraftRow, "key">>,
    ) => void;
    onRemoveRow: (key: string) => void;
};

const VARIANT_STATUS_OPTIONS: readonly SelectOption[] = [
    { label: "Draft", value: "draft" },
    { label: "Published", value: "published" },
    { label: "Archived", value: "archived" },
];

export function ProductVariantsSection({
    rows,
    onAddRow,
    onUpdateRow,
    onRemoveRow,
}: ProductVariantsSectionProps) {
    return (
        <section
            id="product-section-variants"
            className="scroll-mt-24 space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
        >
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Variants
                    </h2>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Define SKUs, snake_case variant types, values, and price deltas.
                    </p>
                </div>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onAddRow}
                >
                    <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
                    Add Variant
                </Button>
            </div>

            {rows.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No product variants added yet.
                </p>
            ) : (
                <div className="space-y-3">
                    {rows.map((row, index) => (
                        <div
                            key={row.key}
                            className="space-y-3 rounded-lg border border-[var(--border)] bg-black/15 p-4"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-[var(--foreground)]">
                                    Variant #{index + 1}
                                </span>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => onRemoveRow(row.key)}
                                    aria-label={`Remove variant ${index + 1}`}
                                >
                                    <Trash2 className="size-3.5" aria-hidden="true" />
                                </Button>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                                <div className="space-y-1">
                                    <Label>SKU</Label>
                                    <Input
                                        value={row.sku}
                                        onChange={(e) =>
                                            onUpdateRow(row.key, { sku: e.target.value })
                                        }
                                        placeholder="e.g. LUG-SPN-24-BLK"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label>Variant Name</Label>
                                    <Input
                                        value={row.name}
                                        onChange={(e) =>
                                            onUpdateRow(row.key, { name: e.target.value })
                                        }
                                        placeholder="e.g. Matte Black"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label>Variant Type (snake_case)</Label>
                                    <Input
                                        value={row.variant_type}
                                        onChange={(e) =>
                                            onUpdateRow(row.key, {
                                                variant_type: e.target.value,
                                            })
                                        }
                                        placeholder="e.g. color_finish"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label>Variant Value</Label>
                                    <Input
                                        value={row.variant_value}
                                        onChange={(e) =>
                                            onUpdateRow(row.key, {
                                                variant_value: e.target.value,
                                            })
                                        }
                                        placeholder="e.g. matte_black"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label>Additional Price</Label>
                                    <Input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={row.additional_price}
                                        onChange={(e) =>
                                            onUpdateRow(row.key, {
                                                additional_price: e.target.value,
                                            })
                                        }
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label>Currency (ISO-4217)</Label>
                                    <Input
                                        value={row.currency}
                                        onChange={(e) =>
                                            onUpdateRow(row.key, {
                                                currency: e.target.value.toUpperCase(),
                                            })
                                        }
                                        maxLength={3}
                                        placeholder="USD"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label>Display Order</Label>
                                    <Input
                                        type="number"
                                        min={0}
                                        value={row.display_order}
                                        onChange={(e) =>
                                            onUpdateRow(row.key, {
                                                display_order: e.target.value,
                                            })
                                        }
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label>Status</Label>
                                    <FormSelect
                                        value={row.status}
                                        onChange={(val) =>
                                            onUpdateRow(row.key, { status: val as ProductStatus })
                                        }
                                        options={VARIANT_STATUS_OPTIONS}
                                        aria-label="Variant status"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
