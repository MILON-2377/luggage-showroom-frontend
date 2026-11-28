export type AttributeDataType =
    | "text"
    | "number"
    | "boolean"
    | "select"
    | "multi_select"
    | string;

export type ProductAttributeOptionInput = {
    label: string;
    value: string;
    display_order?: number;
};

export type CreateProductAttributeRequest = {
    name: string;
    description?: string | null;
    data_type: AttributeDataType;
    unit?: string | null;
    is_custom_allowed?: boolean;
    options?: ProductAttributeOptionInput[];
};

export type ProductAttributeOptionResponse = {
    option_id: string;
    label: string;
    value: string;
    display_order: number;
};

export type ProductAttributeResponse = {
    attribute_id: string;
    name: string;
    slug: string;
    description: string | null;
    data_type: AttributeDataType;
    unit: string | null;
    is_custom_allowed: boolean;
    options: ProductAttributeOptionResponse[];
};

export type ProductAttributeListItemResponse = {
    attribute_id: string;
    name: string;
    slug: string;
    description: string | null;
    data_type: AttributeDataType;
    unit: string | null;
    is_custom_allowed: boolean;
};

export type AttributePagination = {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
    has_previous: boolean;
    has_next: boolean;
};

export type ProductAttributeListResponse = {
    items: ProductAttributeListItemResponse[];
    pagination: AttributePagination;
};

export type ListAttributesParams = {
    search?: string | null;
    data_type?: AttributeDataType | null;
    page?: number;
    page_size?: number;
};

export type UpdateProductAttributeOptionInput = {
    option_id?: string | null;
    label: string;
    value: string;
    display_order?: number;
};

export type UpdateProductAttributeRequest = {
    name?: string | null;
    description?: string | null;
    data_type?: AttributeDataType | null;
    unit?: string | null;
    is_custom_allowed?: boolean | null;
    options?: UpdateProductAttributeOptionInput[] | null;
};