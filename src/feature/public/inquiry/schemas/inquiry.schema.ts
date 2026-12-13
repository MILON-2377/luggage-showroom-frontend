import { z } from "zod";

export const MAX_INQUIRY_ITEMS = 50;
export const MAX_INQUIRY_ATTACHMENTS = 10;
export const MAX_SPECIFICATION_KEYS = 20;
export const MAX_SPECIFICATIONS_BYTES = 4096;
export const MAX_ATTACHMENT_FILE_SIZE = 10 * 1024 * 1024;

export const ALLOWED_ATTACHMENT_MIME_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/csv",
] as const;

const UUID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CURRENCY_PATTERN = /^[A-Z]{3}$/;

export function normalizeSpecifications(
    specs: Record<string, string> | null | undefined,
): Record<string, string> | null {
    if (!specs) return null;
    const entries = Object.entries(specs)
        .map(([k, v]) => [k.trim(), v.trim()] as const)
        .filter(([k, v]) => k.length > 0 && v.length > 0);

    if (entries.length === 0) return null;
    return Object.fromEntries(entries);
}

export const inquiryItemSchema = z
    .object({
        product_id: z
            .string()
            .trim()
            .regex(UUID_PATTERN, "Invalid product ID.")
            .nullable()
            .optional(),
        product_variant_id: z
            .string()
            .trim()
            .regex(UUID_PATTERN, "Invalid product variant ID.")
            .nullable()
            .optional(),
        product_name: z
            .string()
            .trim()
            .min(1, "Product name is required.")
            .max(255, "Product name must be 255 characters or fewer.")
            .nullable()
            .optional(),
        quantity: z
            .number()
            .int("Quantity must be a whole number.")
            .min(1, "Quantity must be at least 1.")
            .max(1_000_000, "Quantity cannot exceed 1,000,000."),
        target_price: z
            .string()
            .trim()
            .refine(
                (val) => val === "" || /^\d+(\.\d{1,2})?$/.test(val),
                "Target price must be a valid non-negative amount (up to 2 decimals).",
            )
            .optional(),
        currency: z
            .string()
            .trim()
            .toUpperCase()
            .refine(
                (val) => val === "" || CURRENCY_PATTERN.test(val),
                "Currency must be a 3-letter ISO code (e.g., USD).",
            )
            .optional(),
        specifications: z.record(z.string(), z.string()).nullable().optional(),
    })
    .superRefine((item, ctx) => {
        const hasProductId = Boolean(item.product_id);
        const hasVariantId = Boolean(item.product_variant_id);
        const hasProductName = Boolean(item.product_name && item.product_name.length > 0);
        const hasTargetPrice = Boolean(item.target_price && item.target_price.length > 0);
        const hasCurrency = Boolean(item.currency && item.currency.length > 0);

        if (hasVariantId && !hasProductId) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["product_variant_id"],
                message: "Variant selection requires a product.",
            });
        }

        if (hasTargetPrice && !hasCurrency) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["currency"],
                message: "Currency is required when target price is specified.",
            });
        }

        if (!hasProductId && !hasProductName) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["product_name"],
                message: "Product name is required for custom items.",
            });
        }

        const normalizedSpecs = normalizeSpecifications(item.specifications);
        if (normalizedSpecs) {
            const keyCount = Object.keys(normalizedSpecs).length;
            if (keyCount > MAX_SPECIFICATION_KEYS) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    path: ["specifications"],
                    message: `Specifications can have at most ${MAX_SPECIFICATION_KEYS} keys.`,
                });
            }
            const byteSize = new TextEncoder().encode(
                JSON.stringify(normalizedSpecs),
            ).length;
            if (byteSize > MAX_SPECIFICATIONS_BYTES) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    path: ["specifications"],
                    message: "Specifications exceed maximum allowed size.",
                });
            }
        }
    });

export const createInquiryFormSchema = z.object({
    customer_name: z
        .string()
        .trim()
        .min(1, "Your name is required.")
        .max(255, "Name must be 255 characters or fewer."),
    company_name: z
        .string()
        .trim()
        .max(255, "Company name must be 255 characters or fewer.")
        .optional(),
    email: z
        .string()
        .trim()
        .min(3, "Email is required.")
        .max(255, "Email must be 255 characters or fewer.")
        .email("Please enter a valid email address."),
    phone: z
        .string()
        .trim()
        .max(50, "Phone number must be 50 characters or fewer.")
        .optional(),
    country: z
        .string()
        .trim()
        .max(100, "Country must be 100 characters or fewer.")
        .optional(),
    subject: z
        .string()
        .trim()
        .max(255, "Subject must be 255 characters or fewer.")
        .optional(),
    message: z
        .string()
        .trim()
        .min(1, "Please enter your inquiry message.")
        .max(5000, "Message must be 5000 characters or fewer."),
    source: z.enum(["contact_form", "product_page"]).default("contact_form"),
    items: z
        .array(inquiryItemSchema)
        .max(MAX_INQUIRY_ITEMS, `Maximum ${MAX_INQUIRY_ITEMS} items allowed.`)
        .default([]),
    attachment_ids: z
        .array(z.string().regex(UUID_PATTERN, "Invalid attachment ID."))
        .max(
            MAX_INQUIRY_ATTACHMENTS,
            `Maximum ${MAX_INQUIRY_ATTACHMENTS} attachments allowed.`,
        )
        .default([]),
    website: z.string().max(255).optional(),
});

export type CreateInquiryFormValues = z.infer<typeof createInquiryFormSchema>;