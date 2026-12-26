// src/feature/public/categories/types/public-categories.types.ts
export type CategoryMediaRole = "thumbnail" | "banner" | "icon" | string;

export interface PublicProductCategoryMediaResponse {
  media_role: CategoryMediaRole;
  url: string;
}

export interface PublicProductCategoryTreeItemResponse {
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  media: PublicProductCategoryMediaResponse[];
  children: PublicProductCategoryTreeItemResponse[];
}

export interface PaginationMetadata {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
  has_previous: boolean;
  has_next: boolean;
}

export interface PublicProductCategoryListResponse {
  items: PublicProductCategoryTreeItemResponse[];
  pagination: PaginationMetadata;
}