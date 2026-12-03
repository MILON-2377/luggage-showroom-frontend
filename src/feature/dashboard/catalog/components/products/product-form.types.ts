import type {
  ProductDetailResponse,
  ProductMediaRole,
  RecordStatus,
} from "../../types/product.types";
import type { ProductCategoryFormSchemaResponse } from "../../types/category-form-schema.types";


export type ProductFormSectionId =
  | "core"
  | "attributes"
  | "variants"
  | "media";

export type VariantDraftRow = {
  key: string;
  id?: string | null;
  sku: string;
  name: string;
  variant_type: string;
  variant_value: string;
  additional_price: string;
  currency: string;
  display_order: string;
  status: RecordStatus;
};

export type AttributeValueDraftRow = {
  key: string;
  id?: string | null;
  is_custom: boolean;
  attribute_id: string;
  custom_attribute_name: string;
  custom_attribute_unit: string;
  value: string;
  option_id: string;
  selected_option_ids_csv: string;
  display_order: string;
};

export type MediaDraftRow = {
  key: string;
  id?: string | null;
  media_asset_id: string;
  media_role: ProductMediaRole;
  display_order: string;
};

export function createRowKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function mapInitialVariants(
  initialData?: ProductDetailResponse,
): VariantDraftRow[] {
  if (!initialData?.variants?.length) return [];
  return initialData.variants.map((v) => ({
    key: createRowKey(),
    id: v.id,
    sku: v.sku,
    name: v.name,
    variant_type: v.variant_type,
    variant_value: v.variant_value,
    additional_price: String(v.additional_price ?? "0.00"),
    currency: v.currency ?? "",
    display_order: String(v.display_order ?? 0),
    status: v.status ?? "draft",
  }));
}

export function mapInitialAttributeValues(
  initialData?: ProductDetailResponse,
): AttributeValueDraftRow[] {
  if (!initialData?.attribute_values?.length) return [];
  return initialData.attribute_values.map((av) => ({
    key: createRowKey(),
    id: av.id,
    is_custom: Boolean(av.is_custom),
    attribute_id: av.attribute_id ?? "",
    custom_attribute_name: av.custom_attribute_name ?? "",
    custom_attribute_unit: av.custom_attribute_unit ?? "",
    value: av.value ?? "",
    option_id: av.option?.option_id ?? "",
    selected_option_ids_csv: (av.selected_options ?? [])
      .map((o) => o.option_id)
      .join(", "),
    display_order: String(av.display_order ?? 0),
  }));
}

export function mapInitialMedia(
  initialData?: ProductDetailResponse,
): MediaDraftRow[] {
  if (!initialData?.media?.length) return [];
  return initialData.media.map((m) => ({
    key: createRowKey(),
    id: m.id,
    media_asset_id: m.media_asset_id,
    media_role: m.media_role ?? "gallery",
    display_order: String(m.display_order ?? 0),
  }));
}

export function syncAttributeValuesWithSchema(
  currentRows: AttributeValueDraftRow[],
  schema?: ProductCategoryFormSchemaResponse,
): AttributeValueDraftRow[] {
  if (!schema) {
    return currentRows;
  }

  const existingByAttributeId = new Map(
    currentRows
      .filter((r) => !r.is_custom && r.attribute_id)
      .map((r) => [r.attribute_id, r]),
  );

  const customRows = currentRows.filter((r) => r.is_custom);

  const schemaRows: AttributeValueDraftRow[] = [...schema.attributes]
    .sort((a, b) => a.display_order - b.display_order)
    .map((attr, idx) => {
      const existing = existingByAttributeId.get(attr.attribute_id);
      if (existing) {
        return {
          ...existing,
          display_order: String(attr.display_order ?? idx),
        };
      }

      return {
        key: createRowKey(),
        is_custom: false,
        attribute_id: attr.attribute_id,
        custom_attribute_name: "",
        custom_attribute_unit: "",
        value: attr.data_type === "boolean" ? "false" : "",
        option_id: "",
        selected_option_ids_csv: "",
        display_order: String(attr.display_order ?? idx),
      };
    });

  return [...schemaRows, ...customRows];
}