export type HomeFeaturedProductCategory = {
  category_id: string;
  name: string;
  slug: string;
};

export type HomeFeaturedProductImage = {
  url: string;
};

export type HomeFeaturedProductItem = {
  product_id: string;
  product_code: string;
  name: string;
  slug: string;
  short_description: string | null;
  category: HomeFeaturedProductCategory;
  is_featured: boolean;
  starting_price: string | number | null;
  currency: string | null;
  primary_image: HomeFeaturedProductImage | null;
};

export type HomeFeaturedProductsResponse = {
  items: HomeFeaturedProductItem[];
  limit: number;
  has_next: boolean;
  next_cursor: string | null;
};

export type FetchHomeFeaturedProductsParams = {
  limit?: number;
  currency?: string | null;
  sort?: "featured" | "newest" | "price_asc" | "price_desc";
};

export interface HomeApiError {
  status: number;
  message: string;
  code?: string;
}