"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
    FormActions,
    FormCheckbox,
    FormField,
    FormSection,
    FormSelect,
    FormTextarea,
    type FormFieldErrorMap,
    type SelectOption,
} from "@/src/feature/common/components";

import type {
    AttributeDataType,
    CreateProductAttributeRequest,
    ProductAttributeOptionResponse,
    ProductAttributeResponse,
    UpdateProductAttributeOptionInput,
    UpdateProductAttributeRequest,
} from "../../types/attribute.types";

export type AttributeFormSubmitPayload =
    | CreateProductAttributeRequest
    | UpdateProductAttributeRequest;

type AttributeOptionRowState = {
    rowKey: string;
    option_id?: string | null;
    label: string;
    value: string;
    display_order: number;
};

type AttributeFormProps = {
    mode?: "create" | "edit";
    initialData?: ProductAttributeResponse;
    isSubmitting?: boolean;
    submitLabel?: string;
    onSubmit: (payload: AttributeFormSubmitPayload) => Promise<void> | void;
    onCancel?: () => void;
};

const DATA_TYPE_OPTIONS: readonly SelectOption[] = [
    { label: "Text", value: "text" },
    { label: "Number", value: "number" },
    { label: "Boolean", value: "boolean" },
    { label: "Date", value: "date" },
    { label: "Select", value: "select" },
    { label: "Multi Select", value: "multi_select" },
];

const OPTION_SUPPORTED_TYPES = new Set<string>(["select", "multi_select"]);

function toNonNegativeInt(value: unknown, fallback = 0): number {
    const num = Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.max(0, Math.trunc(num));
}

function normalizeDataType(value: unknown): AttributeDataType {
    if (
        value === "text" ||
        value === "number" ||
        value === "boolean" ||
        value === "date" ||
        value === "select" ||
        value === "multi_select"
    ) {
        return value;
    }
    return "text";
}

function toOptionRowState(
    option: ProductAttributeOptionResponse,
    index: number,
): AttributeOptionRowState {
    return {
        rowKey: option.option_id || `opt-init-${index}`,
        option_id: option.option_id,
        label: option.label,
        value: option.value,
        display_order: toNonNegativeInt(option.display_order, index),
    };
}

export function AttributeForm({
    mode = "create",
    initialData,
    isSubmitting = false,
    submitLabel,
    onSubmit,
    onCancel,
}: AttributeFormProps) {
    const [name, setName] = useState(initialData?.name ?? "");
    const [description, setDescription] = useState(
        initialData?.description ?? "",
    );
    const [dataType, setDataType] = useState<AttributeDataType>(
        normalizeDataType(initialData?.data_type),
    );
    const [unit, setUnit] = useState(initialData?.unit ?? "");
    const [isCustomAllowed, setIsCustomAllowed] = useState<boolean>(
        Boolean(initialData?.is_custom_allowed),
    );
    const [options, setOptions] = useState<AttributeOptionRowState[]>(() =>
        (initialData?.options ?? []).map((opt, idx) => toOptionRowState(opt, idx)),
    );

    const [errors, setErrors] = useState<FormFieldErrorMap<"name" | "unit">>({});
    const [optionsError, setOptionsError] = useState<string | null>(null);

    const supportsOptions = OPTION_SUPPORTED_TYPES.has(dataType);

    function addOptionRow() {
        setOptionsError(null);
        setOptions((prev) => [
            ...prev,
            {
                rowKey: crypto.randomUUID(),
                option_id: null,
                label: "",
                value: "",
                display_order: prev.length,
            },
        ]);
    }

    function updateOptionRow(
        rowKey: string,
        patch: Partial<Omit<AttributeOptionRowState, "rowKey">>,
    ) {
        setOptionsError(null);
        setOptions((prev) =>
            prev.map((row) => {
                if (row.rowKey !== rowKey) return row;
                return {
                    ...row,
                    ...patch,
                    display_order:
                        patch.display_order !== undefined
                            ? toNonNegativeInt(patch.display_order, row.display_order)
                            : row.display_order,
                };
            }),
        );
    }

    function removeOptionRow(rowKey: string) {
        setOptionsError(null);
        setOptions((prev) =>
            prev
                .filter((row) => row.rowKey !== rowKey)
                .map((row, idx) => ({ ...row, display_order: idx })),
        );
    }

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedUnit = unit.trim();
        const trimmedDescription = description.trim();
        const nextErrors: FormFieldErrorMap<"name" | "unit"> = {};

        if (!trimmedName) {
            nextErrors.name = "Attribute name is required.";
        } else if (trimmedName.length > 150) {
            nextErrors.name = "Attribute name must be 150 characters or fewer.";
        }

        if (trimmedUnit.length > 50) {
            nextErrors.unit = "Unit must be 50 characters or fewer.";
        }

        const activeOptions = supportsOptions ? options : [];
        const hasInvalidOption = activeOptions.some(
            (opt) =>
                !opt.label.trim() ||
                opt.label.trim().length > 150 ||
                !opt.value.trim() ||
                opt.value.trim().length > 150,
        );

        if (hasInvalidOption) {
            setOptionsError(
                "Each option requires both a label and value (1 to 150 characters).",
            );
        } else {
            setOptionsError(null);
        }

        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0 || hasInvalidOption) {
            return;
        }

        const normalizedCreateOptions = activeOptions.map((opt, idx) => ({
            label: opt.label.trim(),
            value: opt.value.trim(),
            display_order: toNonNegativeInt(opt.display_order, idx),
        }));

        const normalizedUpdateOptions: UpdateProductAttributeOptionInput[] =
            activeOptions.map((opt, idx) => ({
                ...(opt.option_id ? { option_id: opt.option_id } : {}),
                label: opt.label.trim(),
                value: opt.value.trim(),
                display_order: toNonNegativeInt(opt.display_order, idx),
            }));

        if (mode === "edit") {
            const payload: UpdateProductAttributeRequest = {
                name: trimmedName,
                description: trimmedDescription ? trimmedDescription : null,
                data_type: dataType,
                unit: trimmedUnit ? trimmedUnit : null,
                is_custom_allowed: isCustomAllowed,
                options: normalizedUpdateOptions,
            };
            await onSubmit(payload);
            return;
        }

        const payload: CreateProductAttributeRequest = {
            name: trimmedName,
            description: trimmedDescription ? trimmedDescription : null,
            data_type: dataType,
            unit: trimmedUnit ? trimmedUnit : null,
            is_custom_allowed: isCustomAllowed,
            options: normalizedCreateOptions,
        };

        await onSubmit(payload);
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <FormSection
                title="Attribute Definition"
                description="Configure the attribute name, data type, measurement unit, and custom value rules."
            >
                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Attribute Name" required error={errors.name}>
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                maxLength={150}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Shell Material"
                            />
                        )}
                    </FormField>

                    <FormField label="Data Type" required>
                        {(fieldProps) => (
                            <FormSelect
                                {...fieldProps}
                                value={dataType}
                                onChange={(val) => setDataType(normalizeDataType(val))}
                                options={DATA_TYPE_OPTIONS}
                            />
                        )}
                    </FormField>

                    <FormField
                        label="Unit"
                        hint="Optional, max 50 chars"
                        error={errors.unit}
                    >
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                maxLength={50}
                                value={unit}
                                onChange={(e) => setUnit(e.target.value)}
                                placeholder="e.g. cm, kg, L"
                            />
                        )}
                    </FormField>

                    <div className="flex items-end pb-1">
                        <FormCheckbox
                            label="Allow custom values"
                            checked={isCustomAllowed}
                            onChange={setIsCustomAllowed}
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <FormField label="Description" hint="Optional">
                            {(fieldProps) => (
                                <FormTextarea
                                    {...fieldProps}
                                    rows={3}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Describe how this attribute is used in product specifications..."
                                />
                            )}
                        </FormField>
                    </div>
                </div>
            </FormSection>

            {supportsOptions && (
                <FormSection
                    title="Preset Options"
                    badge={`${options.length}`}
                    description="Define selectable values and display order for select or multi-select attributes."
                    action={
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addOptionRow}
                        >
                            <Plus className="mr-1.5 size-3.5" aria-hidden="true" />
                            Add Option
                        </Button>
                    }
                >
                    {optionsError && (
                        <p role="alert" className="mb-3 text-xs text-red-500">
                            {optionsError}
                        </p>
                    )}

                    {options.length === 0 ? (
                        <p className="text-xs text-[var(--muted-foreground)]">
                            No options configured yet. Click Add Option to define choices.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {options.map((option, index) => (
                                <div
                                    key={option.rowKey}
                                    className="grid items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 sm:grid-cols-[1fr_1fr_92px_auto]"
                                >
                                    <Input
                                        maxLength={150}
                                        value={option.label}
                                        onChange={(e) =>
                                            updateOptionRow(option.rowKey, { label: e.target.value })
                                        }
                                        placeholder="Option label (e.g. Polycarbonate)"
                                        aria-label={`Option ${index + 1} label`}
                                    />

                                    <Input
                                        maxLength={150}
                                        value={option.value}
                                        onChange={(e) =>
                                            updateOptionRow(option.rowKey, { value: e.target.value })
                                        }
                                        placeholder="Option value (e.g. polycarbonate)"
                                        aria-label={`Option ${index + 1} value`}
                                    />

                                    <Input
                                        type="number"
                                        min={0}
                                        value={option.display_order}
                                        onChange={(e) =>
                                            updateOptionRow(option.rowKey, {
                                                display_order: toNonNegativeInt(e.target.value, 0),
                                            })
                                        }
                                        aria-label={`Option ${index + 1} display order`}
                                    />

                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => removeOptionRow(option.rowKey)}
                                        aria-label={`Remove option ${index + 1}`}
                                    >
                                        <Trash2 className="size-4" aria-hidden="true" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </FormSection>
            )}

            <FormActions
                submitLabel={
                    submitLabel ??
                    (mode === "edit" ? "Save Changes" : "Create Attribute")
                }
                isSubmitting={isSubmitting}
                onCancel={onCancel}
            />
        </form>
    );
}
