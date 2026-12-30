export type Language = "en" | "zh";

export interface PublicFaqItem {
  faq_id: string;
  question: string;
  answer: string;
}

export interface PublicFaqCategory {
  category: string;
  items: PublicFaqItem[];
}

export interface PublicFaqListResponse {
  language: Language | null;
  categories: PublicFaqCategory[];
}