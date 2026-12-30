import type { PublicProductSort } from "./product.types";

export type CatalogSortValue = PublicProductSort;

export interface ProductQuery {
  search: string;
  categoryId: string;
  includeSubcategories: boolean;
  featuredOnly: boolean;
  minPrice: string;
  maxPrice: string;
  currency: string;
  sort: CatalogSortValue;
  page: number;
  pageSize: number;
  cursors: Record<number, string | undefined>;
}

export type QueryPatch = Partial<Omit<ProductQuery, "cursors">> & {
  cursors?: Record<number, string | undefined>;
  nextPageCursor?: { page: number; cursor: string | null };
};

export interface FilterProps {
  query: ProductQuery;
  onChange: (patch: QueryPatch) => void;
}