import { z } from "zod";

export const MAX_FAQ_ANSWER_LENGTH = 10000;

export const faqFormSchema = z.object({
  language: z.enum(["en", "zh"]),
  category: z.string().trim().min(1, "Category is required").max(100),
  question: z.string().trim().min(1, "Question is required").max(500),
  answer: z
    .string()
    .trim()
    .min(1, "Answer is required")
    .max(MAX_FAQ_ANSWER_LENGTH),
  display_order: z.coerce.number().int().min(0).max(100000),
  status: z.enum(["draft", "published", "archived"]),
});

export type FaqFormValues = z.infer<typeof faqFormSchema>;