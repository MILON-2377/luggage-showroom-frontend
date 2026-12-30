export type HomeReviewItem = {
  review_id: string;
  reviewer_name: string;
  company_name: string | null;
  country: string | null;
  avatar_media_id: string | null;
  rating: number;
  title: string | null;
  message: string;
  is_featured: boolean;
  created_at: string;
};

export type HomeReviewPagination = {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
  has_previous: boolean;
  has_next: boolean;
};

export type HomeReviewListResponse = {
  items: HomeReviewItem[];
  pagination: HomeReviewPagination;
};

export type HomeReviewSummaryResponse = {
  total_reviews: number;
  average_rating: number | null;
  rating_counts: Record<string, number>;
};

export type FetchHomeClientReviewsParams = {
  page?: number;
  pageSize?: number;
  featuredOnly?: boolean;
  minRating?: number;
};