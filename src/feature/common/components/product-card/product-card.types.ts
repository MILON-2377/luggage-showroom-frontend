export interface CatalogProductCardCategory {
  category_id?: string;
  name: string;
  slug?: string;
}

export interface CatalogProductCardImage {
  url: string;
}

export interface CatalogProductCardItem {
  product_id: string;
  product_code: string;
  name: string;
  slug: string;
  short_description: string | null;
  category: CatalogProductCardCategory;
  is_featured: boolean;
  starting_price: string | number | null;
  currency: string | null;
  primary_image: CatalogProductCardImage | null;
}