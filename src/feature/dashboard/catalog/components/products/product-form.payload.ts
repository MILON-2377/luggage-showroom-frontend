import type { ProductCategoryFormSchemaResponse } from "../../types/category-form-schema.types";
import type {
    CreateProductRequest,
    ProductAttributeValueInput,
    ProductMediaInput,
    ProductVariantInput,
    UpdateProductAttributeValueInput,
    UpdateProductMediaInput,
    UpdateProductRequest,
    UpdateProductVariantInput,
} from "../../types/product.types";
import type {
    AttributeValueDraftRow,
    MediaDraftRow,
    ProductFormSectionId,
    VariantDraftRow,
} from "./product-form.types";

export type DraftFormValues = {
    mode: "create" | "edit";
    categoryId: string;
    productCode: string;
    name: string;
    shortDescription: string;
    description: string;
    startingPrice: string;
    currency: string;
    minimumOrderQuantity: string;
    displayOrder: string;
    isFeatured: boolean;
    variants: VariantDraftRow[];
    attributeValues: AttributeValueDraftRow[];
    mediaRows: MediaDraftRow[];
    schema?: ProductCategoryFormSchemaResponse;
};

export type FormValidationResult =
    | {
        ok: true;
        payload: CreateProductRequest | UpdateProductRequest;
    }
    | {
        ok: false;
        error: string;
        targetSection: ProductFormSectionId;
    };

export function buildVariantsPayload(
    mode: "create" | "edit",
    variants: VariantDraftRow[],
    fallbackCurrency: string,
): ProductVariantInput[] {
    return variants.map((row) => {
        const parsedPrice = Number(row.additional_price || "0");
        const trimmedCurrency = row.currency.trim().toUpperCase();
        const base: ProductVariantInput = {
            sku: row.sku.trim(),
            name: row.name.trim(),
            variant_type: row.variant_type.trim(),
            variant_value: row.variant_value.trim(),
            additional_price: row.additional_price.trim() || "0.00",
            currency:
                parsedPrice > 0
                    ? trimmedCurrency || fallbackCurrency || null
                    : trimmedCurrency || null,
            display_order: Math.max(0, Number.parseInt(row.display_order, 10) || 0),
            status: row.status,
        };

        if (mode === "edit" && row.id) {
            return { ...base, id: row.id.trim() } as UpdateProductVariantInput;
        }
        return base;
    });
}

export function buildAttributeValuesPayload(
    mode: "create" | "edit",
    attributeValues: AttributeValueDraftRow[],
): ProductAttributeValueInput[] {
    return attributeValues.map((row) => {
        const selectedOptionIds = row.selected_option_ids_csv
            .split(",")
            .map((id) => id.trim())
            .filter(Boolean);

        const normalizedValue = row.value.trim();

        const base: ProductAttributeValueInput = row.is_custom
            ? {
                is_custom: true,
                value: normalizedValue,
                custom_attribute_name: row.custom_attribute_name.trim() || null,
                custom_attribute_unit: row.custom_attribute_unit.trim() || null,
                display_order: Math.max(
                    0,
                    Number.parseInt(row.display_order, 10) || 0,
                ),
            }
            : {
                is_custom: false,
                attribute_id: row.attribute_id.trim() || null,
                value: normalizedValue,
                option_id:
                    selectedOptionIds.length === 0 && row.option_id.trim()
                        ? row.option_id.trim()
                        : null,
                selected_options:
                    selectedOptionIds.length > 0
                        ? selectedOptionIds.map((option_id) => ({ option_id }))
                        : [],
                display_order: Math.max(
                    0,
                    Number.parseInt(row.display_order, 10) || 0,
                ),
            };

        if (mode === "edit" && row.id) {
            return { ...base, id: row.id.trim() } as UpdateProductAttributeValueInput;
        }
        return base;
    });
}

export function buildMediaPayload(
    mode: "create" | "edit",
    mediaRows: MediaDraftRow[],
): ProductMediaInput[] {
    return mediaRows.map((row) => {
        const mediaAssetId = row.media_asset_id.trim();
        const base: ProductMediaInput = {
            media_asset_id: mediaAssetId,
            media_role: row.media_role,
            display_order: Math.max(0, Number.parseInt(row.display_order, 10) || 0),
        };

        if (mode === "edit" && row.id && row.id.trim() !== mediaAssetId) {
            return { ...base, id: row.id.trim() } as UpdateProductMediaInput;
        }
        return base;
    });
}

export function validateAndBuildPayload(
    draft: DraftFormValues,
): FormValidationResult {
    const trimmedCode = draft.productCode.trim();
    const trimmedName = draft.name.trim();

    if (!trimmedCode || !trimmedName) {
        return {
            ok: false,
            error: "Product code and name are required.",
            targetSection: "core",
        };
    }

    if (draft.mode === "create" && !draft.categoryId.trim()) {
        return {
            ok: false,
            error: "Please select a category before creating a product.",
            targetSection: "core",
        };
    }

    const parsedMoq = Number.parseInt(draft.minimumOrderQuantity, 10);
    if (!Number.isFinite(parsedMoq) || parsedMoq < 1) {
        return {
            ok: false,
            error: "Minimum order quantity must be at least 1.",
            targetSection: "core",
        };
    }

    const parsedDisplayOrder = Math.max(
        0,
        Number.parseInt(draft.displayOrder, 10) || 0,
    );

    const hasPriceInput = draft.startingPrice.trim() !== "";
    const normalizedCurrency = draft.currency.trim().toUpperCase();

    if (hasPriceInput && (!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(draft.startingPrice.trim()))) {
        return { ok: false, error: "Starting price must be non-negative with at most two decimal places.", targetSection: "core" };
    }

    if (hasPriceInput && !/^[A-Z]{3}$/.test(normalizedCurrency)) {
        return {
            ok: false,
            error:
                "Provide a valid 3-letter currency code (e.g. USD) with starting price.",
            targetSection: "core",
        };
    }

    const variantsPayload = buildVariantsPayload(
        draft.mode,
        draft.variants,
        normalizedCurrency,
    );
    const attributeValuesPayload = buildAttributeValuesPayload(
        draft.mode,
        draft.attributeValues,
    );
    const mediaPayload = buildMediaPayload(draft.mode, draft.mediaRows);

    if (draft.schema?.attributes?.length) {
        const providedByAttrId = new Map(
            attributeValuesPayload
                .filter((av) => !av.is_custom && av.attribute_id)
                .map((av) => [av.attribute_id as string, av]),
        );

        for (const reqAttr of draft.schema.attributes) {
            if (!reqAttr.is_required) continue;
            const matched = providedByAttrId.get(reqAttr.attribute_id);
            const hasOption =
                Boolean(matched?.option_id) ||
                Boolean(matched?.selected_options && matched.selected_options.length > 0);
            const hasValue = Boolean(matched?.value && matched.value.trim().length > 0);

            if (!hasValue && !hasOption) {
                return {
                    ok: false,
                    error: `Required category attribute "${reqAttr.name}" needs a value.`,
                    targetSection: "attributes",
                };
            }
        }
    }

    for (const v of variantsPayload) {
        if (!v.sku || !v.name || !v.variant_type || !v.variant_value) {
            return {
                ok: false,
                error:
                    "Each variant requires SKU, name, snake_case variant type, and variant value.",
                targetSection: "variants",
            };
        }
        if (!/^[a-z0-9]+(_[a-z0-9]+)*$/.test(v.variant_type)) {
            return {
                ok: false,
                error: `Variant type "${v.variant_type}" must use lowercase snake_case (e.g. color_finish).`,
                targetSection: "variants",
            };
        }
        if (Number(v.additional_price) > 0 && !v.currency) {
            return {
                ok: false,
                error: `Variant "${v.sku}" requires a currency when additional price is set.`,
                targetSection: "variants",
            };
        }
        if (!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(String(v.additional_price))) {
            return { ok: false, error: `Variant "${v.sku}" price must be non-negative with at most two decimal places.`, targetSection: "variants" };
        }
    }

    for (const av of attributeValuesPayload) {
        const hasOption =
            Boolean(av.option_id) ||
            Boolean(av.selected_options && av.selected_options.length > 0);

        if (!av.value && !hasOption) {
            return {
                ok: false,
                error: "Each attribute value entry requires a value or selected option.",
                targetSection: "attributes",
            };
        }
        if (av.is_custom && !av.custom_attribute_name) {
            return {
                ok: false,
                error: "Custom attribute values require a custom attribute name.",
                targetSection: "attributes",
            };
        }
        if (!av.is_custom && !av.attribute_id) {
            return {
                ok: false,
                error: "Standard attribute values require an attribute ID.",
                targetSection: "attributes",
            };
        }
    }

    for (const m of mediaPayload) {
        if (!m.media_asset_id) {
            return {
                ok: false,
                error: "Each media entry requires a media asset ID.",
                targetSection: "media",
            };
        }
    }

    if (draft.mode === "create") {
        const createPayload: CreateProductRequest = {
            category_id: draft.categoryId.trim(),
            product_code: trimmedCode,
            name: trimmedName,
            short_description: draft.shortDescription.trim() || null,
            description: draft.description.trim() || null,
            starting_price: hasPriceInput ? draft.startingPrice.trim() : null,
            currency: hasPriceInput ? normalizedCurrency : null,
            minimum_order_quantity: parsedMoq,
            is_featured: draft.isFeatured,
            display_order: parsedDisplayOrder,
            attribute_values: attributeValuesPayload,
            variants: variantsPayload,
            media: mediaPayload,
        };
        return { ok: true, payload: createPayload };
    }

    const updatePayload: UpdateProductRequest = {
        category_id: draft.categoryId.trim(),
        product_code: trimmedCode,
        name: trimmedName,
        short_description: draft.shortDescription.trim() || null,
        description: draft.description.trim() || null,
        starting_price: hasPriceInput ? draft.startingPrice.trim() : null,
        currency: hasPriceInput ? normalizedCurrency : null,
        minimum_order_quantity: parsedMoq,
        is_featured: draft.isFeatured,
        display_order: parsedDisplayOrder,
        attribute_values:
            attributeValuesPayload as UpdateProductAttributeValueInput[],
        variants: variantsPayload as UpdateProductVariantInput[],
        media: mediaPayload as UpdateProductMediaInput[],
    };

    return { ok: true, payload: updatePayload };
}
