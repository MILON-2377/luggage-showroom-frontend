import { z } from "zod";

const UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const EMAIL_REGEX = /^[^@\s]+@[^@\s]+$/;

export const publicInquiryItemSchema = z
    .object({
        product_id: z
            .string()
            .trim()
            .regex(UUID_REGEX, "Invalid product ID.")
            .nullable()
            .optional(),
        product_variant_id: z
            .string()
            .trim()
            .regex(UUID_REGEX, "Invalid product variant ID.")
            .nullable()
            .optional(),
        product_name: z
            .string()
            .trim()
            .max(255, "Product name must be 255 characters or less.")
            .optional(),
        quantity: z.coerce
            .number({ error: "Quantity must be a number." })
            .int("Quantity must be a whole number.")
            .min(1, "Quantity must be at least 1.")
            .max(1_000_000, "Quantity cannot exceed 1,000,000."),
        target_price: z
            .string()
            .trim()
            .optional()
            .refine(
                (val) => !val || (/^\d+(\.\d{1,2})?$/.test(val) && Number(val) >= 0),
                "Enter a valid non-negative price (up to 2 decimal places).",
            ),
        currency: z
            .string()
            .trim()
            .toUpperCase()
            .optional()
            .refine(
                (val) => !val || /^[A-Z]{3}$/.test(val),
                "Currency must be a 3-letter ISO code (e.g., USD, CNY, EUR).",
            ),
    })
    .superRefine((item, ctx) => {
        if (item.product_variant_id && !item.product_id) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["product_variant_id"],
                message: "Variant requires a product ID.",
            });
        }
        if (item.target_price && !item.currency) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["currency"],
                message: "Currency is required when target price is provided.",
            });
        }
        if (!item.product_id && !item.product_name?.trim()) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["product_name"],
                message: "Product name is required.",
            });
        }
    });

export const publicInquiryFormSchema = z.object({
    customer_name: z
        .string()
        .trim()
        .min(1, "Your name is required.")
        .max(255, "Name must be 255 characters or less."),
    company_name: z
        .string()
        .trim()
        .max(255, "Company name must be 255 characters or less.")
        .optional(),
    email: z
        .string()
        .trim()
        .min(3, "Email is required.")
        .max(255, "Email must be 255 characters or less.")
        .regex(EMAIL_REGEX, "Please enter a valid email address."),
    phone: z
        .string()
        .trim()
        .max(50, "Phone number must be 50 characters or less.")
        .optional(),
    country: z
        .string()
        .trim()
        .max(100, "Country must be 100 characters or less.")
        .optional(),
    subject: z
        .string()
        .trim()
        .max(255, "Subject must be 255 characters or less.")
        .optional(),
    message: z
        .string()
        .trim()
        .min(1, "Please enter your inquiry message.")
        .max(5000, "Message must be 5,000 characters or less."),
    source: z.enum(["contact_form", "product_page"]).default("contact_form"),
    items: z
        .array(publicInquiryItemSchema)
        .max(50, "You can include up to 50 product items.")
        .default([]),
    website: z.string().max(255).optional(),
});

export type PublicInquiryFormValues = z.infer<typeof publicInquiryFormSchema>;
export type PublicInquiryItemFormValues = z.infer<typeof publicInquiryItemSchema>;