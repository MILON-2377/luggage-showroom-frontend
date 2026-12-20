import { adminFetch } from "@/src/lib/api/client";
import { ADMIN_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type {
  CreateFaqPayload,
  FaqCategoriesResponse,
  FaqItem,
  FaqLanguage,
  FaqListResponse,
  ListFaqsParams,
  UpdateFaqPayload,
} from "../types/faq.types";

function buildFaqListQuery(params: ListFaqsParams): string {
  const searchParams = new URLSearchParams();

  if (params.page !== undefined) {
    searchParams.set("page", String(params.page));
  }
  if (params.page_size !== undefined) {
    searchParams.set("page_size", String(params.page_size));
  }
  if (params.search && params.search.trim()) {
    searchParams.set("search", params.search.trim());
  }
  if (params.language) {
    searchParams.set("language", params.language);
  }
  if (params.category && params.category.trim()) {
    searchParams.set("category", params.category.trim());
  }
  if (params.status?.length) {
    for (const s of params.status) {
      searchParams.append("status", s);
    }
  }
  if (params.include_deleted !== undefined) {
    searchParams.set("include_deleted", String(params.include_deleted));
  }

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export function listAdminFaqs(params: ListFaqsParams = {}): Promise<FaqListResponse> {
  return adminFetch<FaqListResponse>(
    `${ADMIN_ENDPOINTS.faqs.list}${buildFaqListQuery(params)}`,
    { method: "GET" },
  );
}

export function listAdminFaqCategories(
  language?: FaqLanguage,
): Promise<FaqCategoriesResponse> {
  const query = language ? `?language=${encodeURIComponent(language)}` : "";
  return adminFetch<FaqCategoriesResponse>(
    `${ADMIN_ENDPOINTS.faqs.categories}${query}`,
    { method: "GET" },
  );
}

export function getAdminFaq(faqId: string): Promise<FaqItem> {
  return adminFetch<FaqItem>(ADMIN_ENDPOINTS.faqs.detail(faqId), {
    method: "GET",
  });
}

export function createAdminFaq(payload: CreateFaqPayload): Promise<FaqItem> {
  return adminFetch<FaqItem>(ADMIN_ENDPOINTS.faqs.create, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function updateAdminFaq(
  faqId: string,
  payload: UpdateFaqPayload,
): Promise<FaqItem> {
  return adminFetch<FaqItem>(ADMIN_ENDPOINTS.faqs.update(faqId), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export function deleteAdminFaq(faqId: string): Promise<void> {
  return adminFetch<void>(ADMIN_ENDPOINTS.faqs.delete(faqId), {
    method: "DELETE",
  });
}

export function restoreAdminFaq(faqId: string): Promise<FaqItem> {
  return adminFetch<FaqItem>(ADMIN_ENDPOINTS.faqs.restore(faqId), {
    method: "POST",
  });
}