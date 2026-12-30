import type { PublicInquiryItemFormValues } from "../schemas/inquiry.schema";
import type { PublicInquirySource } from "../types/inquiry.types";

const UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type InitialInquiryPrefill = {
    source: PublicInquirySource;
    subject: string;
    items: PublicInquiryItemFormValues[];
};

export function parseInquiryQueryPrefill(
    searchParams: URLSearchParams,
): InitialInquiryPrefill {
    const rawProductId = searchParams.get("productId")?.trim() || null;
    const rawVariantId = searchParams.get("productVariantId")?.trim() || null;
    const rawProductName = searchParams.get("productName")?.trim() || "";
    const rawSource = searchParams.get("source")?.trim();

    const validProductId =
        rawProductId && UUID_REGEX.test(rawProductId) ? rawProductId : null;
    const validVariantId =
        validProductId && rawVariantId && UUID_REGEX.test(rawVariantId)
            ? rawVariantId
            : null;

    const hasProductContext = Boolean(validProductId || rawProductName);
    const source: PublicInquirySource =
        rawSource === "product_page" || hasProductContext
            ? "product_page"
            : "contact_form";

    const items: PublicInquiryItemFormValues[] = hasProductContext
        ? [
            {
                product_id: validProductId,
                product_variant_id: validVariantId,
                product_name: rawProductName || "Selected Product",
                quantity: 1,
                target_price: "",
                currency: "USD",
            },
        ]
        : [];

    const subject = rawProductName ? `Product Inquiry: ${rawProductName}` : "";

    return {
        source,
        subject,
        items,
    };
}