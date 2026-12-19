
import { publicFetch } from "@/src/lib/api/client";
import type {
    ListPublicCategoriesParams,
    PublicProductCategoryListResponse,
} from "../types/category.types";

const CATEGORIES_PATH = "categories";

function buildCategoriesQueryString(params: ListPublicCategoriesParams): string {
    const searchParams = new URLSearchParams();

    if (params.page !== undefined) {
        searchParams.set("page", String(params.page));
    }

    if (params.page_size !== undefined) {
        searchParams.set("page_size", String(params.page_size));
    }

    const query = searchParams.toString();
    return query ? `?${query}` : "";
}

export const manufacturingCategoryApi = {
    listPublic(
        params: ListPublicCategoriesParams = {},
    ): Promise<PublicProductCategoryListResponse> {
        const queryString = buildCategoriesQueryString(params);
        return publicFetch<PublicProductCategoryListResponse>(
            `${CATEGORIES_PATH}${queryString}`,
        );
    },
};