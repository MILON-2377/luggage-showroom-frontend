export type ProductStatus = "draft" | "published" | "archived";
export type RecordStatus = ProductStatus;

export type ProductMediaRole = "primary" | "gallery" | "document" | "video";

export type ProductSortField =
    | "display_order"
    | "created_at"
    | "updated_at"
    | "name"
    ;

export type SortDirection = "asc" | "desc";

export type CurrencyCode = string;

export type ProductAttributeValueOptionInput = {
    option_id: string;
};

export type ProductAttributeValueInput = {
    attribute_id?: string | null;
    value: string;
    is_custom?: boolean;
    custom_attribute_name?: string | null;
    custom_attribute_unit?: string | null;
    display_order?: number;
    option_id?: string | null;
    selected_options?: ProductAttributeValueOptionInput[];
};

export type UpdateProductAttributeValueInput = ProductAttributeValueInput & {
    id?: string | null;
};

export type ProductVariantInput = {
    sku: string;
    name: string;
    variant_type: string;
    variant_value: string;
    additional_price?: string | number;
    currency?: CurrencyCode | null;
    display_order?: number;
    status?: RecordStatus;
};

export type UpdateProductVariantInput = ProductVariantInput & {
    id?: string | null;
};

export type ProductMediaInput = {
    media_asset_id: string;
    media_role: ProductMediaRole;
    display_order?: number;
};

export type UpdateProductMediaInput = ProductMediaInput & {
    id?: string | null;
};

export type CreateProductRequest = {
    category_id: string;
    product_code: string;
    name: string;
    short_description?: string | null;
    description?: string | null;
    starting_price?: string | number | null;
    currency?: CurrencyCode | null;
    minimum_order_quantity?: number;
    is_featured?: boolean;
    display_order?: number;
    attribute_values?: ProductAttributeValueInput[];
    variants?: ProductVariantInput[];
    media?: ProductMediaInput[];
};

export type CreateProductResponse = {
    product_id: string;
    category_id: string;
    product_code: string;
    name: string;
    slug: string;
    status: RecordStatus;
};

export type UpdateProductRequest = {
    category_id?: string;
    product_code?: string;
    name?: string;
    short_description?: string | null;
    description?: string | null;
    starting_price?: string | number | null;
    currency?: CurrencyCode | null;
    minimum_order_quantity?: number;
    is_featured?: boolean;
    display_order?: number;
    variants?: UpdateProductVariantInput[];
    attribute_values?: UpdateProductAttributeValueInput[];
    media?: UpdateProductMediaInput[];
};

export type UpdateProductResponse = {
    product_id: string;
    category_id: string;
    product_code: string;
    name: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    starting_price: string | number | null;
    currency: string | null;
    minimum_order_quantity: number;
    is_featured: boolean;
    display_order: number;
    status: RecordStatus;
};

export type ProductListCategoryResponse = {
    category_id: string;
    name: string;
    slug: string;
};

export type ProductListImageResponse = {
    media_asset_id: string;
    url: string;
};

export type ProductListItemResponse = {
    product_id: string;
    product_code: string;
    name: string;
    slug: string;
    status: RecordStatus;
    category: ProductListCategoryResponse;
    is_featured: boolean;
    display_order: number;
    starting_price: string | number | null;
    currency: string | null;
    created_at: string;
    updated_at: string;
    primary_image: ProductListImageResponse | null;
};

export type PaginationMetadata = {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
    has_previous: boolean;
    has_next: boolean;
};

export type ProductListResponse = {
    items: ProductListItemResponse[];
    pagination: PaginationMetadata;
};

export type ProductCategorySummaryResponse = {
    category_id: string;
    name: string;
    slug: string;
};

export type ProductDetailOptionResponse = {
    option_id: string;
    label: string;
    value: string;
};

export type ProductDetailAttributeValueResponse = {
    id: string;
    attribute_id: string | null;
    attribute_name: string | null;
    attribute_slug: string | null;
    attribute_data_type: string | null;
    attribute_unit: string | null;
    is_custom: boolean;
    custom_attribute_name: string | null;
    custom_attribute_unit: string | null;
    value: string;
    display_order: number;
    option: ProductDetailOptionResponse | null;
    selected_options: ProductDetailOptionResponse[];
};

export type ProductDetailVariantResponse = {
    id: string;
    sku: string;
    name: string;
    variant_type: string;
    variant_value: string;
    additional_price: string | number;
    currency: string | null;
    display_order: number;
    status: RecordStatus;
};

export type ProductDetailMediaResponse = {
    id: string;
    media_asset_id: string;
    media_role: ProductMediaRole;
    display_order: number;
    url: string | null;
};

export type ProductDetailResponse = {
    product_id: string;
    category: ProductCategorySummaryResponse;
    product_code: string;
    name: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    starting_price: string | number | null;
    currency: string | null;
    minimum_order_quantity: number;
    is_featured: boolean;
    display_order: number;
    status: RecordStatus;
    published_at: string | null;
    created_by: string | null;
    updated_by: string | null;
    created_at: string;
    updated_at: string;
    attribute_values: ProductDetailAttributeValueResponse[];
    variants: ProductDetailVariantResponse[];
    media: ProductDetailMediaResponse[];
};

export type ListProductsParams = {
    page?: number;
    page_size?: number;
    search?: string | null;
    status?: RecordStatus | null;
    category_id?: string | null;
    include_subcategories?: boolean;
    is_featured?: boolean | null;
    sort_by?: ProductSortField;
    sort_direction?: SortDirection;
};
