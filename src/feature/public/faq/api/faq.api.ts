import { publicFetch } from "@/src/lib/api/client";
import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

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
    const path = query
        ? `${PUBLIC_ENDPOINTS.faqs.list}?${query}`
        : PUBLIC_ENDPOINTS.faqs.list;

    return publicFetch<PublicFaqListResponse>(path, { signal });
}