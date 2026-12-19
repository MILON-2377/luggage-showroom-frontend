
export type CategoryMediaRole =
    | "COVER"
    | "THUMBNAIL"
    | "BANNER"
    | "GALLERY"
    | "ICON"
    | (string & {});

export interface PublicProductCategoryMedia {
    media_role: CategoryMediaRole;
    url: string;
}

export interface PublicProductCategoryTreeItem {
    category_id: string;
    name: string;
    slug: string;
    description: string | null;
    media: PublicProductCategoryMedia[];
    children: PublicProductCategoryTreeItem[];
}

export interface CategoryPaginationMetadata {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
    has_previous: boolean;
    has_next: boolean;
}

export interface PublicProductCategoryListResponse {
    items: PublicProductCategoryTreeItem[];
    pagination: CategoryPaginationMetadata;
}

export interface ListPublicCategoriesParams {
    page?: number;
    page_size?: number;
}