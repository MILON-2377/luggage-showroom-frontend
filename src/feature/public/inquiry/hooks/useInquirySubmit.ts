"use client";

import { useCallback, useState } from "react";

import { createPublicInquiry } from "../api/inquiry.api";
import {
  createInquiryFormSchema,
  normalizeSpecifications,
} from "../schemas/inquiry.schema";
import type {
  CreatePublicInquiryItemPayload,
  CreatePublicInquiryPayload,
  CreatePublicInquiryResponse,
  InquiryBasketItem,
  PublicInquirySource,
} from "../types/inquiry.types";

export interface InquiryContactDraft {
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  subject: string;
  message: string;
  website: string;
}

export interface SubmitInquiryParams {
  contact: InquiryContactDraft;
  source: PublicInquirySource;
  items: InquiryBasketItem[];
  attachmentIds: string[];
  isUploadingAttachments: boolean;
  onSuccess?: (response: CreatePublicInquiryResponse) => void;
}

function buildPayload(
  contact: InquiryContactDraft,
  source: PublicInquirySource,
  items: InquiryBasketItem[],
  attachmentIds: string[],
): CreatePublicInquiryPayload {
  const mappedItems: CreatePublicInquiryItemPayload[] = items.map((item) => {
    const cleanProductId = item.productId?.trim() || null;
    const cleanVariantId = cleanProductId
      ? item.productVariantId?.trim() || null
      : null;
    const cleanProductName = item.productName.trim() || null;
    const cleanTargetPrice = item.targetPrice.trim();
    const cleanCurrency = item.currency.trim().toUpperCase();
    const cleanSpecs = normalizeSpecifications(item.specifications);

    return {
      product_id: cleanProductId,
      product_variant_id: cleanVariantId,
      product_name: cleanProductName,
      quantity: item.quantity,
      target_price: cleanTargetPrice ? cleanTargetPrice : null,
      currency: cleanCurrency ? cleanCurrency : null,
      specifications: cleanSpecs,
    };
  });

  return {
    customer_name: contact.customerName.trim(),
    company_name: contact.companyName.trim() || null,
    email: contact.email.trim(),
    phone: contact.phone.trim() || null,
    country: contact.country.trim() || null,
    subject: contact.subject.trim() || null,
    message: contact.message.trim(),
    source,
    items: mappedItems,
    attachment_ids: attachmentIds,
    website: contact.website.trim() || null,
  };
}

export function useInquirySubmit() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<CreatePublicInquiryResponse | null>(
    null,
  );

  const clearErrors = useCallback(() => {
    setSubmitError(null);
    setFieldErrors({});
  }, []);

  const resetReceipt = useCallback(() => {
    setReceipt(null);
    setSubmitError(null);
    setFieldErrors({});
  }, []);

  const submit = useCallback(
    async ({
      contact,
      source,
      items,
      attachmentIds,
      isUploadingAttachments,
      onSuccess,
    }: SubmitInquiryParams): Promise<CreatePublicInquiryResponse | null> => {
      if (isSubmitting) return null;

      if (isUploadingAttachments) {
        setSubmitError(
          "Please wait for all attachments to finish uploading before submitting.",
        );
        return null;
      }

      setSubmitError(null);
      setFieldErrors({});

      const rawValidationInput = {
        customer_name: contact.customerName,
        company_name: contact.companyName || undefined,
        email: contact.email,
        phone: contact.phone || undefined,
        country: contact.country || undefined,
        subject: contact.subject || undefined,
        message: contact.message,
        source,
        items: items.map((item) => ({
          product_id: item.productId || null,
          product_variant_id: item.productId
            ? item.productVariantId || null
            : null,
          product_name: item.productName || null,
          quantity: item.quantity,
          target_price: item.targetPrice || "",
          currency: item.currency || "",
          specifications: item.specifications,
        })),
        attachment_ids: attachmentIds,
        website: contact.website || undefined,
      };

      const parsed = createInquiryFormSchema.safeParse(rawValidationInput);
      if (!parsed.success) {
        const nextFieldErrors: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          const pathKey = issue.path.join(".");
          if (pathKey && !nextFieldErrors[pathKey]) {
            nextFieldErrors[pathKey] = issue.message;
          }
        }
        setFieldErrors(nextFieldErrors);
        setSubmitError(
          parsed.error.issues[0]?.message ||
            "Please review the highlighted fields and try again.",
        );
        return null;
      }

      setIsSubmitting(true);
      try {
        const payload = buildPayload(contact, source, items, attachmentIds);
        const result = await createPublicInquiry(payload);
        setReceipt(result);
        onSuccess?.(result);
        return result;
      } catch (err) {
        setSubmitError(
          err instanceof Error
            ? err.message
            : "Unable to submit your inquiry right now. Please try again.",
        );
        return null;
      } finally {
        setIsSubmitting(false);
      }
    },
    [isSubmitting],
  );

  return {
    isSubmitting,
    submitError,
    fieldErrors,
    receipt,
    submit,
    clearErrors,
    resetReceipt,
  };
}