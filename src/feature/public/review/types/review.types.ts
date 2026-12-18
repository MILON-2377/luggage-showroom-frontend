export type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface PublicReviewItem {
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
}

export interface PaginationMetadata {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
  has_previous: boolean;
  has_next: boolean;
}

export interface PublicReviewListResponse {
  items: PublicReviewItem[];
  pagination: PaginationMetadata;
}

export interface ReviewSummaryResponse {
  total_reviews: number;
  average_rating: number | null;
  rating_counts: Record<string, number>;
}

export interface SubmitReviewRequest {
  reviewer_name: string;
  company_name?: string | null;
  country?: string | null;
  reviewer_email?: string | null;
  rating: number;
  title?: string | null;
  message: string;
  website?: string | null; // honeypot
}

export interface SubmitReviewResponse {
  review_id: string;
  status: ReviewStatus;
}