import { z } from "zod";

const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const optionalUuidSchema = z
    .string()
    .trim()
    .refine((val) => val === "" || uuidRegex.test(val), {
        message: "Avatar Media ID must be a valid UUID.",
    });

const optionalEmailSchema = z
    .string()
    .trim()
    .refine((val) => val === "" || z.string().email().safeParse(val).success, {
        message: "Reviewer email must be a valid email address.",
    });

export const createReviewFormSchema = z.object({
    reviewer_name: z
        .string()
        .trim()
        .min(1, "Reviewer name is required.")
        .max(120, "Reviewer name must be 120 characters or fewer."),
    company_name: z
        .string()
        .trim()
        .max(150, "Company name must be 150 characters or fewer."),
    country: z
        .string()
        .trim()
        .max(100, "Country must be 100 characters or fewer."),
    reviewer_email: optionalEmailSchema,
    avatar_media_id: optionalUuidSchema,
    rating: z.coerce
        .number()
        .int("Rating must be a whole number.")
        .min(1, "Rating must be at least 1.")
        .max(5, "Rating must be 5 or less."),
    title: z
        .string()
        .trim()
        .max(150, "Title must be 150 characters or fewer."),
    message: z
        .string()
        .trim()
        .min(1, "Review message is required.")
        .max(2000, "Review message must be 2000 characters or fewer."),
    is_featured: z.boolean(),
    display_order: z.coerce
        .number()
        .int("Display order must be a whole number.")
        .min(0, "Display order cannot be negative."),
});

export type CreateReviewFormValues = z.infer<typeof createReviewFormSchema>;