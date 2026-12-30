import { z } from "zod";

export const FAQ_LANGUAGE_VALUES = ["en", "zh"] as const;
export const FAQ_STATUS_VALUES = ["draft", "published", "archived"] as const;

export const MAX_FAQ_CATEGORY_LENGTH = 100;
export const MAX_FAQ_QUESTION_LENGTH = 500;
export const MAX_FAQ_ANSWER_LENGTH = 10_000;
export const MAX_FAQ_DISPLAY_ORDER = 100_000;

export const faqLanguageSchema = z.enum(FAQ_LANGUAGE_VALUES);
export const faqStatusSchema = z.enum(FAQ_STATUS_VALUES);

export const faqUpsertSchema = z.object({
  language: faqLanguageSchema.default("en"),
  category: z
    .string()
    .trim()
    .min(1, "Category is required.")
    .max(
      MAX_FAQ_CATEGORY_LENGTH,
      `Category must be ${MAX_FAQ_CATEGORY_LENGTH} characters or fewer.`,
    ),
  question: z
    .string()
    .trim()
    .min(1, "Question is required.")
    .max(
      MAX_FAQ_QUESTION_LENGTH,
      `Question must be ${MAX_FAQ_QUESTION_LENGTH} characters or fewer.`,
    ),
  answer: z
    .string()
    .trim()
    .min(1, "Answer is required.")
    .max(
      MAX_FAQ_ANSWER_LENGTH,
      `Answer must be ${MAX_FAQ_ANSWER_LENGTH} characters or fewer.`,
    ),
  display_order: z.coerce
    .number()
    .int("Display order must be a whole number.")
    .min(0, "Display order must be 0 or greater.")
    .max(
      MAX_FAQ_DISPLAY_ORDER,
      `Display order must be ${MAX_FAQ_DISPLAY_ORDER} or fewer.`,
    )
    .default(0),
  status: faqStatusSchema.default("draft"),
});

export const faqFilterSchema = z.object({
  page: z.number().int().min(1).default(1),
  page_size: z.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(150).optional(),
  language: faqLanguageSchema.optional(),
  category: z.string().trim().max(MAX_FAQ_CATEGORY_LENGTH).optional(),
  status: z.array(faqStatusSchema).optional(),
  include_deleted: z.boolean().default(false),
});

export type FaqUpsertFormValues = z.input<typeof faqUpsertSchema>;
export type FaqUpsertParsedValues = z.output<typeof faqUpsertSchema>;
export type FaqFilterValues = z.output<typeof faqFilterSchema>;