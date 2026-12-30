import { z } from "zod";

const emptyToUndefined = (val: unknown) =>
  typeof val === "string" && val.trim() === "" ? undefined : val;

export const submitReviewSchema = z.object({
  reviewer_name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(120, "Name must be 120 characters or fewer."),
  company_name: z.preprocess(
    emptyToUndefined,
    z.string().trim().max(150, "Company name must be 150 characters or fewer.").optional(),
  ),
  country: z.preprocess(
    emptyToUndefined,
    z.string().trim().max(100, "Country must be 100 characters or fewer.").optional(),
  ),
  reviewer_email: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .toLowerCase()
      .email("Please enter a valid email address.")
      .max(255, "Email must be 255 characters or fewer.")
      .optional(),
  ),
  rating: z
    .number()
    .int("Rating must be a whole number.")
    .min(1, "Select a rating between 1 and 5 stars.")
    .max(5, "Select a rating between 1 and 5 stars."),
  title: z.preprocess(
    emptyToUndefined,
    z.string().trim().max(150, "Headline must be 150 characters or fewer.").optional(),
  ),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters in your review.")
    .max(2000, "Review must be 2000 characters or fewer."),
  website: z.preprocess(
    emptyToUndefined,
    z.string().max(200).optional(),
  ),
});

export type SubmitReviewInput = z.infer<typeof submitReviewSchema>;