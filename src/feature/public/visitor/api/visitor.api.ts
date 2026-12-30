import { publicFetch } from "@/src/lib/api/client";
import { PUBLIC_ENDPOINTS } from "@/src/lib/api/client/endpoints";

import type { RecordPageViewRequest } from "../types/visitor.types";

export function recordPageView(
    payload: RecordPageViewRequest,
): Promise<void> {
    return publicFetch<void>(PUBLIC_ENDPOINTS.visitors.recordPageView, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
}