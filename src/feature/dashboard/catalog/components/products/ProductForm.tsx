"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@/src/components/ui/button";
import type { SelectOption } from "@/src/feature/common/components";

import type { ProductCategoryFormSchemaResponse } from "../../types/category-form-schema.types";
import type {
  CreateProductRequest,
  ProductDetailResponse,
  UpdateProductRequest,
} from "../../types/product.types";
import { CatalogErrorState } from "../shared";
import { validateAndBuildPayload } from "./product-form.payload";
import {
  createRowKey,
  mapInitialAttributeValues,
  mapInitialMedia,
  mapInitialVariants,
  syncAttributeValuesWithSchema,
  type AttributeValueDraftRow,
  type MediaDraftRow,
  type ProductFormSectionId,
  type VariantDraftRow,
} from "./product-form.types";
import {
  ProductAttributesSection,
  ProductCoreSection,
  ProductMediaSection,
  ProductVariantsSection,
} from "./sections";

export type ProductFormMode = "create" | "edit";

export type ProductFormSubmitPayload =
  | CreateProductRequest
  | UpdateProductRequest;

type ProductFormProps = {
  mode: ProductFormMode;
  initialData?: ProductDetailResponse;
  categoryId?: string;
  onCategoryIdChange?: (categoryId: string) => void;
  categoryOptions?: readonly SelectOption[];
  categorySchema?: ProductCategoryFormSchemaResponse;
  isSchemaLoading?: boolean;
  isSubmitting?: boolean;
  submitLabel?: string;
  onSubmit: (payload: ProductFormSubmitPayload) => void | Promise<void>;
  onCancel: () => void;
};

const SECTION_NAV_ITEMS: readonly {
  id: ProductFormSectionId;
  label: string;
  description: string;
}[] = [
    {
      id: "core",
      label: "Core Details",
      description: "Identity, pricing & MOQ",
    },
    {
      id: "attributes",
      label: "Attributes",
      description: "Specs & option values",
    },
    {
      id: "variants",
      label: "Variants",
      description: "SKUs & price deltas",
    },
    {
      id: "media",
      label: "Media",
      description: "Images & asset links",
    },
  ];

export function ProductForm({
  mode,
  initialData,
  categoryId: controlledCategoryId,
  onCategoryIdChange,
  categoryOptions = [],
  categorySchema,
  isSchemaLoading = false,
  isSubmitting = false,
  submitLabel,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [activeSection, setActiveSection] =
    useState<ProductFormSectionId>("core");

  const [internalCategoryId, setInternalCategoryId] = useState<string>(
    initialData?.category.category_id ?? categoryOptions[0]?.value ?? "",
  );
  const categoryId = controlledCategoryId ?? internalCategoryId;

  function handleCategoryChange(nextCategoryId: string) {
    setInternalCategoryId(nextCategoryId);
    onCategoryIdChange?.(nextCategoryId);
  }

  const [productCode, setProductCode] = useState<string>(
    initialData?.product_code ?? "",
  );
  const [name, setName] = useState<string>(initialData?.name ?? "");
  const [shortDescription, setShortDescription] = useState<string>(
    initialData?.short_description ?? "",
  );
  const [description, setDescription] = useState<string>(
    initialData?.description ?? "",
  );
  const [startingPrice, setStartingPrice] = useState<string>(
    initialData?.starting_price !== null &&
      initialData?.starting_price !== undefined
      ? String(initialData.starting_price)
      : "",
  );
  const [currency, setCurrency] = useState<string>(
    initialData?.currency ?? "USD",
  );
  const [minimumOrderQuantity, setMinimumOrderQuantity] = useState<string>(
    String(initialData?.minimum_order_quantity ?? 1),
  );
  const [displayOrder, setDisplayOrder] = useState<string>(
    String(initialData?.display_order ?? 0),
  );
  const [isFeatured, setIsFeatured] = useState<boolean>(
    Boolean(initialData?.is_featured),
  );

  const [variants, setVariants] = useState<VariantDraftRow[]>(() =>
    mapInitialVariants(initialData),
  );

  const [syncedSchemaCategoryId, setSyncedSchemaCategoryId] = useState<
    string | undefined
  >(categorySchema?.category_id);

  const [attributeValues, setAttributeValues] = useState<
    AttributeValueDraftRow[]
  >(() =>
    syncAttributeValuesWithSchema(
      mapInitialAttributeValues(initialData),
      categorySchema,
    ),
  );

  if (
    categorySchema &&
    categorySchema.category_id !== syncedSchemaCategoryId
  ) {
    setSyncedSchemaCategoryId(categorySchema.category_id);
    setAttributeValues((prev) =>
      syncAttributeValuesWithSchema(prev, categorySchema),
    );
  }

  const [mediaRows, setMediaRows] = useState<MediaDraftRow[]>(() =>
    mapInitialMedia(initialData),
  );

  const [formError, setFormError] = useState<string | null>(null);


  function addVariantRow() {
    setVariants((prev) => [
      ...prev,
      {
        key: createRowKey(),
        sku: "",
        name: "",
        variant_type: "",
        variant_value: "",
        additional_price: "0.00",
        currency: currency.trim().toUpperCase() || "USD",
        display_order: String(prev.length),
        status: "draft",
      },
    ]);
  }

  function updateVariantRow(
    key: string,
    patch: Partial<Omit<VariantDraftRow, "key">>,
  ) {
    setVariants((prev) =>
      prev.map((row) => (row.key === key ? { ...row, ...patch } : row)),
    );
  }

  function removeVariantRow(key: string) {
    setVariants((prev) => prev.filter((row) => row.key !== key));
  }

  function addAttributeValueRow() {
    setAttributeValues((prev) => [
      ...prev,
      {
        key: createRowKey(),
        is_custom: false,
        attribute_id: "",
        custom_attribute_name: "",
        custom_attribute_unit: "",
        value: "",
        option_id: "",
        selected_option_ids_csv: "",
        display_order: String(prev.length),
      },
    ]);
  }

  function updateAttributeValueRow(
    key: string,
    patch: Partial<Omit<AttributeValueDraftRow, "key">>,
  ) {
    setAttributeValues((prev) =>
      prev.map((row) => {
        if (row.key !== key) return row;
        const next = { ...row, ...patch };
        if (patch.is_custom === true) {
          next.attribute_id = "";
          next.option_id = "";
          next.selected_option_ids_csv = "";
        } else if (patch.is_custom === false) {
          next.custom_attribute_name = "";
          next.custom_attribute_unit = "";
        }
        return next;
      }),
    );
  }

  function removeAttributeValueRow(key: string) {
    setAttributeValues((prev) => prev.filter((row) => row.key !== key));
  }

  function addMediaRow() {
    setMediaRows((prev) => [
      ...prev,
      {
        key: createRowKey(),
        media_asset_id: "",
        media_role: prev.length === 0 ? "primary" : "gallery",
        display_order: String(prev.length),
      },
    ]);
  }

  function updateMediaRow(
    key: string,
    patch: Partial<Omit<MediaDraftRow, "key">>,
  ) {
    setMediaRows((prev) =>
      prev.map((row) => (row.key === key ? { ...row, ...patch } : row)),
    );
  }

  function removeMediaRow(key: string) {
    setMediaRows((prev) => prev.filter((row) => row.key !== key));
  }

  function getSectionBadgeCount(id: ProductFormSectionId): number | null {
    if (id === "attributes") return attributeValues.length;
    if (id === "variants") return variants.length;
    if (id === "media") return mediaRows.length;
    return null;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    const result = validateAndBuildPayload({
      mode,
      categoryId,
      productCode,
      name,
      shortDescription,
      description,
      startingPrice,
      currency,
      minimumOrderQuantity,
      displayOrder,
      isFeatured,
      variants,
      attributeValues,
      mediaRows,
      schema: categorySchema,
    });

    if (!result.ok) {
      setFormError(result.error);
      setActiveSection(result.targetSection);
      return;
    }

    await onSubmit(result.payload);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formError && (
        <CatalogErrorState
          variant="banner"
          error={formError}
          fallbackMessage={formError}
        />
      )}

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside
          aria-label="Product form sections"
          className="w-full shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 lg:sticky lg:top-4 lg:w-60"
        >
          <div className="flex flex-row gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
            {SECTION_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const badgeCount = getSectionBadgeCount(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  aria-current={isActive ? "step" : undefined}
                  className={`relative flex shrink-0 items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left transition-colors lg:w-full ${isActive
                      ? "bg-[#e2c387]/12 text-[#e2c387]"
                      : "text-[var(--muted-foreground)] hover:bg-black/20 hover:text-[var(--foreground)]"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="product-form-vertical-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute top-1.5 bottom-1.5 left-0 w-1 rounded-r-full bg-[#e2c387]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="min-w-0 pl-1.5">
                    <div className="text-xs font-semibold">{item.label}</div>
                    <div className="hidden text-[11px] text-[var(--muted-foreground)] lg:block">
                      {item.description}
                    </div>
                  </div>

                  {badgeCount !== null && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium leading-none ${isActive
                          ? "bg-[#e2c387] text-[#241016]"
                          : "bg-black/25 text-[var(--foreground)]"
                        }`}
                    >
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            {activeSection === "core" && (
              <motion.div
                key="section-core"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <ProductCoreSection
                  mode={mode}
                  categoryId={categoryId}
                  categoryName={
                    categorySchema?.name ??
                    categoryOptions.find((o) => o.value === categoryId)?.label
                  }
                  onCategoryIdChange={handleCategoryChange}
                  categoryOptions={categoryOptions}
                  productCode={productCode}
                  onProductCodeChange={setProductCode}
                  name={name}
                  onNameChange={setName}
                  minimumOrderQuantity={minimumOrderQuantity}
                  onMinimumOrderQuantityChange={setMinimumOrderQuantity}
                  startingPrice={startingPrice}
                  onStartingPriceChange={setStartingPrice}
                  currency={currency}
                  onCurrencyChange={setCurrency}
                  displayOrder={displayOrder}
                  onDisplayOrderChange={setDisplayOrder}
                  isFeatured={isFeatured}
                  onIsFeaturedChange={setIsFeatured}
                  shortDescription={shortDescription}
                  onShortDescriptionChange={setShortDescription}
                  description={description}
                  onDescriptionChange={setDescription}
                />
              </motion.div>
            )}

            {activeSection === "attributes" && (
              <motion.div
                key="section-attributes"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <ProductAttributesSection
                  rows={attributeValues}
                  schema={categorySchema}
                  isSchemaLoading={isSchemaLoading}
                  onAddRow={addAttributeValueRow}
                  onUpdateRow={updateAttributeValueRow}
                  onRemoveRow={removeAttributeValueRow}
                />
              </motion.div>
            )}

            {activeSection === "variants" && (
              <motion.div
                key="section-variants"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <ProductVariantsSection
                  rows={variants}
                  onAddRow={addVariantRow}
                  onUpdateRow={updateVariantRow}
                  onRemoveRow={removeVariantRow}
                />
              </motion.div>
            )}

            {activeSection === "media" && (
              <motion.div
                key="section-media"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <ProductMediaSection
                  rows={mediaRows}
                  onChangeRows={setMediaRows}
                  onAddRow={addMediaRow}
                  onUpdateRow={updateMediaRow}
                  onRemoveRow={removeMediaRow}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-[var(--border)] pt-4">
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : submitLabel ??
            (mode === "create" ? "Create Product" : "Save Changes")}
        </Button>
      </div>
    </form>
  );
}