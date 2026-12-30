"use client";

import { useCallback, useEffect, useState } from "react";

import { fetchPublicQuotation } from "../api/quotation.api";
import type {
  PublicQuotation,
  QuotationApiError,
} from "../types/quotation.types";

export interface UsePublicQuotationResult {
  quotation: PublicQuotation | null;
  isLoading: boolean;
  error: QuotationApiError | null;
  refetch: () => void;
  patchStatus: (nextStatus: string) => void;
}

export function usePublicQuotation(token: string): UsePublicQuotationResult {
  const trimmedToken = token.trim();
  const [reloadKey, setReloadKey] = useState(0);
  const [state, setState] = useState<{
    resolvedKey: string;
    quotation: PublicQuotation | null;
    error: QuotationApiError | null;
  }>({
    resolvedKey: "",
    quotation: null,
    error: null,
  });

  const requestKey = `${trimmedToken}:${reloadKey}`;

  useEffect(() => {
    if (!trimmedToken) return;

    const controller = new AbortController();

    fetchPublicQuotation(trimmedToken, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setState({
          resolvedKey: requestKey,
          quotation: data,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const apiError = err as QuotationApiError;
        setState({
          resolvedKey: requestKey,
          quotation: null,
          error: {
            status: apiError?.status ?? 500,
            message:
              apiError?.message ??
              "Unable to load quotation. Please try again.",
          },
        });
      });

    return () => controller.abort();
  }, [trimmedToken, requestKey]);

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  const patchStatus = useCallback((nextStatus: string) => {
    setState((prev) =>
      prev.quotation
        ? { ...prev, quotation: { ...prev.quotation, status: nextStatus } }
        : prev,
    );
  }, []);

  if (!trimmedToken) {
    return {
      quotation: null,
      isLoading: false,
      error: { status: 404, message: "Invalid quotation link." },
      refetch,
      patchStatus,
    };
  }

  const isLoading = state.resolvedKey !== requestKey;

  return {
    quotation: isLoading ? null : state.quotation,
    isLoading,
    error: isLoading ? null : state.error,
    refetch,
    patchStatus,
  };
}