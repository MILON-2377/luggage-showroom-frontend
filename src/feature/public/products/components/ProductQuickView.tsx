export type PublicProductMediaRole =
    | "primary"
    | "gallery"
    | "detail"
    | "lifestyle"
    | "thumbnail";

export type PublicProductSort =
    | "featured"
    | "newest"
    | "price_asc"
    | "price_desc";

export type PublicProductListCategory = {
    category_id: string;
    name: string;
    slug: string;
};

export type PublicProductListImage = {
    url: string;
};

export type PublicProductListItem = {
    product_id: string;
    product_code: string;
    name: string;
    slug: string;
    short_description: string | null;
    category: PublicProductListCategory;
    is_featured: boolean;
    starting_price: string | number | null;
    currency: string | null;
    primary_image: PublicProductListImage | null;
};

export type PublicProductListResponse = {
    items: PublicProductListItem[];
    limit: number;
    has_next: boolean;
    next_cursor: string | null;
};

export type ListPublicProductsParams = {
    limit?: number;
    cursor?: string | null;
    q?: string | null;
    category_id?: string | null;
    include_subcategories?: boolean;
    is_featured?: boolean | null;
    min_price?: string | number | null;
    max_price?: string | number | null;
    currency?: string | null;
    sort?: PublicProductSort;
};

export type PublicProductDetailOption = {
    option_id: string;
    label: string;
    value: string;
};

export type PublicProductDetailAttributeValue = {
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
    option: PublicProductDetailOption | null;
    selected_options: PublicProductDetailOption[];
};

export type PublicProductDetailVariant = {
    id: string;
    sku: string;
    name: string;
    variant_type: string;
    variant_value: string;
    additional_price: string | number;
    currency: string | null;
    display_order: number;
};

export type PublicProductDetailMedia = {
    id: string;
    media_asset_id: string;
    media_role: PublicProductMediaRole;
    display_order: number;
    url: string;
};

export type PublicProductDetail = {
    product_id: string;
    category: PublicProductListCategory;
    product_code: string;
    name: string;
    slug: string;
    short_description: string | null;
    description: string | null;
    starting_price: string | number | null;
    currency: string | null;
    minimum_order_quantity: number;
    is_featured: boolean;
    published_at: string | null;
    attribute_values: PublicProductDetailAttributeValue[];
    variants: PublicProductDetailVariant[];
    media: PublicProductDetailMedia[];
};