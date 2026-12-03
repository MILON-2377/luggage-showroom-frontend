
export type ActiveProductCategoryTreeItem = {
    category_id: string;
    parent_id: string | null;
    name: string;
    slug: string;
    children: ActiveProductCategoryTreeItem[];
};

export type ActiveProductCategoryListResponse = {
    items: ActiveProductCategoryTreeItem[];
};

export type AttributeDataType =
    | "text"
    | "number"
    | "boolean"
    | "date"
    | "select"
    | "multi_select";

export type ProductAttributeOption = {
    option_id: string;
    label: string;
    value: string;
    display_order: number;
};

export type ProductCategoryFormAttribute = {
    attribute_id: string;
    name: string;
    slug: string;
    description: string | null;
    data_type: AttributeDataType;
    unit: string | null;
    is_custom_allowed: boolean;
    is_required: boolean;
    display_order: number;
    options: ProductAttributeOption[];
};

export type ProductCategoryFormSchemaResponse = {
    category_id: string;
    name: string;
    slug: string;
    attributes: ProductCategoryFormAttribute[];
};