
import type { RecordStatus } from "./product.types";

export type ProductLifecycleAction =
    | "publish"
    | "unpublish"
    | "archive"
    | "restore";

export type ProductLifecycleRequest = {
    product_ids: string[];
};

export type ProductLifecycleItemResponse = {
    product_id: string;
    success: boolean;
    status: RecordStatus | null;
    error_code: string | null;
    error_message: string | null;
};

export type ProductLifecycleResponse = {
    items: ProductLifecycleItemResponse[];
};