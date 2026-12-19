export type FaqLanguage = "en" | "zh";

export type RecordStatus = "draft" | "published" | "archived";

export interface FaqItem {
  faq_id: string;
  language: FaqLanguage;
  category: string;
  question: string;
  answer: string;
  display_order: number;
  status: RecordStatus;
  created_by: string | null;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface PaginationMetadata {
  page: number;
  page_size: number;
  total_items: number;
  total_pages: number;
  has_previous: boolean;
  has_next: boolean;
}

export interface FaqListResponse {
  items: FaqItem[];
  pagination: PaginationMetadata;
}

export interface FaqCategoriesResponse {
  categories: string[];
}

export interface CreateFaqPayload {
  language: FaqLanguage;
  category: string;
  question: string;
  answer: string;
  display_order: number;
  status: RecordStatus;
}

export type UpdateFaqPayload = CreateFaqPayload;

export interface ListFaqsParams {
  page?: number;
  page_size?: number;
  search?: string;
  language?: FaqLanguage;
  category?: string;
  status?: RecordStatus[];
  include_deleted?: boolean;
}