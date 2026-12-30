"use client";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { FormSelect, type SelectOption } from "@/src/feature/common/components";

import type {
    ProductCategoryFormAttribute,
    ProductCategoryFormSchemaResponse,
} from "../../../types/category-form-schema.types";
import type { AttributeValueDraftRow } from "../product-form.types";

type ProductAttributesSectionProps = {
    rows: AttributeValueDraftRow[];
    schema?: ProductCategoryFormSchemaResponse;
    isSchemaLoading?: boolean;
    onAddRow: () => void;
    onUpdateRow: (
        key: string,
        patch: Partial<Omit<AttributeValueDraftRow, "key">>,
    ) => void;
    onRemoveRow: (key: string) => void;
};

function parseSelectedOptionIds(csv: string): string[] {
    return csv
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean);
}

export function ProductAttributesSection({
    rows,
    schema,
    isSchemaLoading = false,
    onAddRow,
    onUpdateRow,
    onRemoveRow,
}: ProductAttributesSectionProps) {
    const schemaById = new Map<string, ProductCategoryFormAttribute>(
        (schema?.attributes ?? []).map((attr) => [attr.attribute_id, attr]),
    );

    const schemaRows = rows.filter(
        (row) => !row.is_custom && row.attribute_id && schemaById.has(row.attribute_id),
    );
    const manualOrCustomRows = rows.filter(
        (row) =>
            row.is_custom || !row.attribute_id || !schemaById.has(row.attribute_id),
    );

    function renderSchemaControl(
        row: AttributeValueDraftRow,
        attr: ProductCategoryFormAttribute,
    ) {
        if (attr.data_type === "select") {
            const options: SelectOption[] = [
                { label: "Select an option", value: "" },
                ...attr.options.map((opt) => ({
                    label: opt.label,
                    value: opt.option_id,
                })),
            ];

            return (
                <div className="space-y-1">
                    <Label>
                        {attr.name}
                        {attr.unit ? ` (${attr.unit})` : ""}
                        {attr.is_required ? " *" : ""}
                    </Label>
                    <FormSelect
                        value={row.option_id}
                        onChange={(selectedOptionId) => {
                            const matched = attr.options.find(
                                (o) => o.option_id === selectedOptionId,
                            );
                            onUpdateRow(row.key, {
                                option_id: selectedOptionId,
                                selected_option_ids_csv: "",
                                value: matched ? matched.value || matched.label : "",
                            });
                        }}
                        options={options}
                        aria-label={attr.name}
                    />
                </div>
            );
        }

        if (attr.data_type === "multi_select") {
            const selectedIds = parseSelectedOptionIds(row.selected_option_ids_csv);

            return (
                <div className="space-y-1.5 sm:col-span-2">
                    <Label>
                        {attr.name}
                        {attr.unit ? ` (${attr.unit})` : ""}
                        {attr.is_required ? " *" : ""}
                    </Label>
                    <div className="flex flex-wrap gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                        {attr.options.map((opt) => {
                            const checked = selectedIds.includes(opt.option_id);
                            return (
                                <label
                                    key={opt.option_id}
                                    className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs transition-colors ${checked
                                            ? "border-[#e2c387] bg-[#e2c387]/15 text-[#e2c387]"
                                            : "border-[var(--border)] text-[var(--foreground)] hover:bg-black/15"
                                        }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={(e) => {
                                            const nextIds = e.target.checked
                                                ? [...selectedIds, opt.option_id]
                                                : selectedIds.filter((id) => id !== opt.option_id);
                                            const nextLabels = attr.options
                                                .filter((o) => nextIds.includes(o.option_id))
                                                .map((o) => o.value || o.label)
                                                .join(", ");

                                            onUpdateRow(row.key, {
                                                option_id: "",
                                                selected_option_ids_csv: nextIds.join(", "),
                                                value: nextLabels,
                                            });
                                        }}
                                        className="size-3.5 accent-[#e2c387]"
                                    />
                                    <span>{opt.label}</span>
                                </label>
                            );
                        })}
                    </div>
                </div>
            );
        }

        if (attr.data_type === "boolean") {
            const isTrue = row.value === "true";
            return (
                <div className="space-y-1">
                    <Label>
                        {attr.name}
                        {attr.unit ? ` (${attr.unit})` : ""}
                        {attr.is_required ? " *" : ""}
                    </Label>
                    <label className="flex h-11 cursor-pointer items-center justify-between rounded-md border border-input bg-surface px-3 text-sm text-foreground">
                        <span>{isTrue ? "Yes / Enabled" : "No / Disabled"}</span>
                        <input
                            type="checkbox"
                            checked={isTrue}
                            onChange={(e) =>
                                onUpdateRow(row.key, {
                                    value: e.target.checked ? "true" : "false",
                                })
                            }
                            className="size-4 accent-[#e2c387]"
                        />
                    </label>
                </div>
            );
        }

        const inputType =
            attr.data_type === "number"
                ? "number"
                : attr.data_type === "date"
                    ? "date"
                    : "text";

        return (
            <div className="space-y-1">
                <Label>
                    {attr.name}
                    {attr.unit ? ` (${attr.unit})` : ""}
                    {attr.is_required ? " *" : ""}
                </Label>
                <Input
                    type={inputType}
                    step={attr.data_type === "number" ? "any" : undefined}
                    value={row.value}
                    onChange={(e) =>
                        onUpdateRow(row.key, {
                            value: e.target.value,
                        })
                    }
                    placeholder={attr.description ?? `Enter ${attr.name.toLowerCase()}`}
                />
            </div>
        );
    }

    return (
        <section
            id="product-section-attributes"
            className="scroll-mt-24 space-y-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
        >
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Attribute Values
                    </h2>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        {schema
                            ? `Schema attributes for ${schema.name} plus custom specifications.`
                            : "Attach catalog attributes or custom one-off specifications."}
                    </p>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={onAddRow}>
                    <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
                    Add Custom / Manual Row
                </Button>
            </div>

            {isSchemaLoading && (
                <p className="text-xs text-[var(--muted-foreground)]">
                    Loading category attribute schema...
                </p>
            )}

            {schemaRows.length > 0 && (
                <div className="space-y-3">
                    {schemaRows.map((row) => {
                        const attr = schemaById.get(row.attribute_id);
                        if (!attr) return null;

                        return (
                            <div
                                key={row.key}
                                className="space-y-2 rounded-lg border border-[var(--border)] bg-black/15 p-4"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                        <span className="text-xs font-medium text-[var(--foreground)]">
                                            {attr.name}
                                        </span>
                                        {attr.description && (
                                            <p className="text-[11px] text-[var(--muted-foreground)]">
                                                {attr.description}
                                            </p>
                                        )}
                                    </div>

                                    {attr.is_custom_allowed && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onUpdateRow(row.key, {
                                                    is_custom: true,
                                                    custom_attribute_name: attr.name,
                                                    custom_attribute_unit: attr.unit ?? "",
                                                    option_id: "",
                                                    selected_option_ids_csv: "",
                                                })
                                            }
                                            className="text-[11px] font-medium text-[#e2c387] hover:underline"
                                        >
                                            Use custom value instead
                                        </button>
                                    )}
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    {renderSchemaControl(row, attr)}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {manualOrCustomRows.length === 0 && schemaRows.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">
                    No attribute values configured yet.
                </p>
            ) : (
                manualOrCustomRows.length > 0 && (
                    <div className="space-y-3">
                        {manualOrCustomRows.map((row, index) => (
                            <div
                                key={row.key}
                                className="space-y-3 rounded-lg border border-[var(--border)] bg-black/15 p-4"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--foreground)]">
                                        <input
                                            type="checkbox"
                                            checked={row.is_custom}
                                            onChange={(e) =>
                                                onUpdateRow(row.key, {
                                                    is_custom: e.target.checked,
                                                })
                                            }
                                            className="size-4 accent-[#e2c387]"
                                        />
                                        <span>Custom attribute</span>
                                    </label>

                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => onRemoveRow(row.key)}
                                        aria-label={`Remove attribute value ${index + 1}`}
                                    >
                                        <Trash2 className="size-3.5" aria-hidden="true" />
                                    </Button>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-3">
                                    {row.is_custom ? (
                                        <>
                                            <div className="space-y-1">
                                                <Label>Custom Attribute Name</Label>
                                                <Input
                                                    value={row.custom_attribute_name}
                                                    onChange={(e) =>
                                                        onUpdateRow(row.key, {
                                                            custom_attribute_name: e.target.value,
                                                        })
                                                    }
                                                    placeholder="e.g. Wheel System"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <Label>Custom Unit (Optional)</Label>
                                                <Input
                                                    value={row.custom_attribute_unit}
                                                    onChange={(e) =>
                                                        onUpdateRow(row.key, {
                                                            custom_attribute_unit: e.target.value,
                                                        })
                                                    }
                                                    placeholder="e.g. mm"
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="space-y-1">
                                                <Label>Attribute ID</Label>
                                                <Input
                                                    value={row.attribute_id}
                                                    onChange={(e) =>
                                                        onUpdateRow(row.key, {
                                                            attribute_id: e.target.value,
                                                        })
                                                    }
                                                    placeholder="Attribute UUID"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <Label>Option ID (Single Select)</Label>
                                                <Input
                                                    value={row.option_id}
                                                    onChange={(e) =>
                                                        onUpdateRow(row.key, {
                                                            option_id: e.target.value,
                                                        })
                                                    }
                                                    placeholder="Optional Option UUID"
                                                />
                                            </div>
                                        </>
                                    )}

                                    <div className="space-y-1">
                                        <Label>Value</Label>
                                        <Input
                                            value={row.value}
                                            onChange={(e) =>
                                                onUpdateRow(row.key, {
                                                    value: e.target.value,
                                                })
                                            }
                                            placeholder="e.g. Polycarbonate"
                                        />
                                    </div>
                                </div>

                                {!row.is_custom && (
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <div className="space-y-1">
                                            <Label>Selected Option IDs (CSV for Multi-Select)</Label>
                                            <Input
                                                value={row.selected_option_ids_csv}
                                                onChange={(e) =>
                                                    onUpdateRow(row.key, {
                                                        selected_option_ids_csv: e.target.value,
                                                    })
                                                }
                                                placeholder="uuid-1, uuid-2"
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
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )
            )}
        </section>
    );
}