"use client";

import { useCallback, useState } from "react";

import {
  acceptPublicQuotation,
  createPublicQuotationChangeRequest,
  fetchPublicQuotationPdfBlob,
  rejectPublicQuotation,
} from "../api/quotation.api";
import {
  acceptQuotationSchema,
  quotationChangeRequestSchema,
  rejectQuotationSchema,
  type AcceptQuotationFormValues,
  type QuotationChangeRequestFormValues,
  type RejectQuotationFormValues,
} from "../schemas/quotation.schema";
import {
  getFieldErrors,
  getFriendlyApiErrorMessage,
} from "@/src/lib/api/errors/api-error";

import type {
  AcceptPublicQuotationResponse,
  QuotationChangeRequestResponse,
  RejectPublicQuotationResponse,
} from "../types/quotation.types";

export interface ActionMutationState {
  isSubmitting: boolean;
  error: string | null;
  fieldErrors: Record<string, string>;
}

const INITIAL_MUTATION_STATE: ActionMutationState = {
  isSubmitting: false,
  error: null,
  fieldErrors: {},
};

function mapZodIssues(
  issues: Array<{ path: PropertyKey[]; message: string }>,
): Record<string, string> {
  const mapped: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !mapped[key]) {
      mapped[key] = issue.message;
    }
  }
  return mapped;
}

export function useQuotationActions(token: string) {
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [mutation, setMutation] = useState<ActionMutationState>(
    INITIAL_MUTATION_STATE,
  );

  const resetMutationState = useCallback(() => {
    setMutation(INITIAL_MUTATION_STATE);
  }, []);

  const downloadPdf = useCallback(
    async (fallbackFilename?: string) => {
      setIsDownloadingPdf(true);
      setPdfError(null);

      try {
        const { blob, filename } = await fetchPublicQuotationPdfBlob(token);
        const objectUrl = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = objectUrl;
        anchor.download = fallbackFilename || filename;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(objectUrl);
      } catch (err) {
        setPdfError(
          getFriendlyApiErrorMessage(err, "Failed to download PDF."),
        );
      } finally {
        setIsDownloadingPdf(false);
      }
    },
    [token],
  );

  const submitAccept = useCallback(
    async (
      values: AcceptQuotationFormValues,
    ): Promise<AcceptPublicQuotationResponse | null> => {
      const parsed = acceptQuotationSchema.safeParse(values);
      if (!parsed.success) {
        setMutation({
          isSubmitting: false,
          error: "Please fix the highlighted fields.",
          fieldErrors: mapZodIssues(parsed.error.issues),
        });
        return null;
      }

      setMutation({ isSubmitting: true, error: null, fieldErrors: {} });

      try {
        const res = await acceptPublicQuotation(token, parsed.data);
        setMutation(INITIAL_MUTATION_STATE);
        return res;
      } catch (err) {
        setMutation({
          isSubmitting: false,
          error: getFriendlyApiErrorMessage(err, "Failed to accept quotation."),
          fieldErrors: getFieldErrors(err),
        });
        return null;
      }
    },
    [token],
  );

  const submitReject = useCallback(
    async (
      values: RejectQuotationFormValues,
    ): Promise<RejectPublicQuotationResponse | null> => {
      const parsed = rejectQuotationSchema.safeParse(values);
      if (!parsed.success) {
        setMutation({
          isSubmitting: false,
          error: "Please fix the highlighted fields.",
          fieldErrors: mapZodIssues(parsed.error.issues),
        });
        return null;
      }

      setMutation({ isSubmitting: true, error: null, fieldErrors: {} });

      try {
        const res = await rejectPublicQuotation(token, {
          rejected_by_name: parsed.data.rejected_by_name,
          rejected_by_email: parsed.data.rejected_by_email,
          reason: parsed.data.reason || null,
        });
        setMutation(INITIAL_MUTATION_STATE);
        return res;
      } catch (err) {
        setMutation({
          isSubmitting: false,
          error: getFriendlyApiErrorMessage(err, "Failed to reject quotation."),
          fieldErrors: getFieldErrors(err),
        });
        return null;
      }
    },
    [token],
  );

  const submitChangeRequest = useCallback(
    async (
      values: QuotationChangeRequestFormValues,
    ): Promise<QuotationChangeRequestResponse | null> => {
      const parsed = quotationChangeRequestSchema.safeParse(values);
      if (!parsed.success) {
        setMutation({
          isSubmitting: false,
          error: "Please fix the highlighted fields.",
          fieldErrors: mapZodIssues(parsed.error.issues),
        });
        return null;
      }

      setMutation({ isSubmitting: true, error: null, fieldErrors: {} });

      try {
        const res = await createPublicQuotationChangeRequest(
          token,
          parsed.data,
        );
        setMutation(INITIAL_MUTATION_STATE);
        return res;
      } catch (err) {
        setMutation({
          isSubmitting: false,
          error: getFriendlyApiErrorMessage(
            err,
            "Failed to submit change request.",
          ),
          fieldErrors: getFieldErrors(err),
        });
        return null;
      }
    },
    [token],
  );

  return {
    isDownloadingPdf,
    pdfError,
    mutation,
    resetMutationState,
    downloadPdf,
    submitAccept,
    submitReject,
    submitChangeRequest,
  };
}