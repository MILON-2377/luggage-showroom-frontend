"use client";

import { useMemo } from "react";
import { FolderTree, Loader2 } from "lucide-react";

import { Label } from "@/src/components/ui/label";
import { FormSelect, type SelectOption } from "@/src/feature/common/components";

import type { ActiveProductCategoryTreeItem } from "../../types/category-form-schema.types";

export function flattenActiveCategoryTree(
    items: readonly ActiveProductCategoryTreeItem[],
    depth = 0,
): SelectOption[] {
    const result: SelectOption[] = [];
    const prefix = depth > 0 ? `${"— ".repeat(depth)}` : "";

    for (const item of items) {
        result.push({
            label: `${prefix}${item.name}`,
            value: item.category_id,
        });

        if (item.children?.length) {
            result.push(...flattenActiveCategoryTree(item.children, depth + 1));
        }
    }

    return result;
}

type CategoryDiscoveryBarProps = {
    categories: readonly ActiveProductCategoryTreeItem[];
    selectedCategoryId: string;
    onSelectCategory: (categoryId: string) => void;
    isLoadingCategories?: boolean;
    isLoadingSchema?: boolean;
    schemaAttributeCount?: number;
};

export function CategoryDiscoveryBar({
    categories,
    selectedCategoryId,
    onSelectCategory,
    isLoadingCategories = false,
    isLoadingSchema = false,
    schemaAttributeCount,
}: CategoryDiscoveryBarProps) {
    const options = useMemo<SelectOption[]>(() => {
        const flattened = flattenActiveCategoryTree(categories);
        return [{ label: "Select a category first...", value: "" }, ...flattened];
    }, [categories]);

    return (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex-1 space-y-1.5">
                    <Label
                        htmlFor="discovery-category-select"
                        className="inline-flex items-center gap-1.5"
                    >
                        <FolderTree className="size-3.5 text-[#e2c387]" aria-hidden="true" />
                        <span>1. Select Product Category</span>
                    </Label>

                    <FormSelect
                        value={selectedCategoryId}
                        onChange={onSelectCategory}
                        options={options}
                        aria-label="Product Category"
                    />
                </div>

                <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
                    {(isLoadingCategories || isLoadingSchema) && (
                        <span className="inline-flex items-center gap-1.5 text-[#e2c387]">
                            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                            <span>
                                {isLoadingCategories
                                    ? "Loading categories..."
                                    : "Loading form schema..."}
                            </span>
                        </span>
                    )}

                    {!isLoadingCategories &&
                        !isLoadingSchema &&
                        selectedCategoryId &&
                        typeof schemaAttributeCount === "number" && (
                            <span className="rounded-md border border-[var(--border)] bg-black/15 px-2.5 py-1 text-[11px] text-[var(--foreground)]">
                                {schemaAttributeCount} schema attribute
                                {schemaAttributeCount === 1 ? "" : "s"} loaded
                            </span>
                        )}
                </div>
            </div>
        </div>
    );
}