import { z } from "zod";

export const acceptQuotationSchema = z.object({
  accepted_by_name: z
    .string()
    .trim()
    .min(1, "Name is required.")
    .max(255, "Name must be 255 characters or fewer."),
  accepted_by_email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
});

export type AcceptQuotationFormValues = z.infer<typeof acceptQuotationSchema>;

export const rejectQuotationSchema = z.object({
  rejected_by_name: z
    .string()
    .trim()
    .min(1, "Name is required.")
    .max(255, "Name must be 255 characters or fewer."),
  rejected_by_email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  reason: z
    .string()
    .trim()
    .max(5000, "Reason must be 5,000 characters or fewer.")
    .optional()
    .or(z.literal("")),
});

export type RejectQuotationFormValues = z.infer<typeof rejectQuotationSchema>;

export const quotationChangeRequestSchema = z.object({
  requested_by_name: z
    .string()
    .trim()
    .min(1, "Name is required.")
    .max(255, "Name must be 255 characters or fewer."),
  requested_by_email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(1, "Please describe the requested changes.")
    .max(10000, "Message must be 10,000 characters or fewer."),
});

export type QuotationChangeRequestFormValues = z.infer<
  typeof quotationChangeRequestSchema
>;