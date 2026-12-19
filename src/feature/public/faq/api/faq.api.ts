import { publicFetch } from "@/src/lib/api/client";

import type { Language, PublicFaqListResponse } from "../types/faq.types";

export function getPublicFaqs(
  language?: Language,
  signal?: AbortSignal,
): Promise<PublicFaqListResponse> {
  const search = new URLSearchParams();
  if (language) {
    search.set("language", language);
  }

  const query = search.toString();
  const path = query ? `faqs?${query}` : "faqs";

  return publicFetch<PublicFaqListResponse>(path, { signal });
}