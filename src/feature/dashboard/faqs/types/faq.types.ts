export type FaqLanguage = "en" | "zh";

export type FaqRecordStatus = "draft" | "published" | "archived";

export interface FaqItem {
  faq_id: string;
  language: FaqLanguage;
  category: string;
  question: string;
  answer: string;
  display_order: number;
  status: FaqRecordStatus;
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

export interface FaqUpsertPayload {
  language: FaqLanguage;
  category: string;
  question: string;
  answer: string;
  display_order: number;
  status: FaqRecordStatus;
}

export type CreateFaqPayload = FaqUpsertPayload;
export type UpdateFaqPayload = FaqUpsertPayload;

export interface ListFaqsParams {
  page?: number;
  page_size?: number;
  search?: string;
  language?: FaqLanguage;
  category?: string;
  status?: FaqRecordStatus[];
  include_deleted?: boolean;
}