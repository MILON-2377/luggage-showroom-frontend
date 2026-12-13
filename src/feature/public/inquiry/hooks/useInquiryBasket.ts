"use client";

import { useCallback } from "react";

import {
  useInquiryBasketContext,
  type AddInquiryBasketItemInput,
} from "../context/InquiryBasketContext";

export type { AddInquiryBasketItemInput };

export function useInquiryBasket() {
  const {
    items,
    totalCount,
    totalQuantity,
    isFull,
    addItem,
    updateItem,
    removeItem,
    clearBasket,
  } = useInquiryBasketContext();

  const addCatalogProduct = useCallback(
    (input: {
      productId: string;
      productName: string;
      productCode?: string | null;
      productVariantId?: string | null;
      variantLabel?: string | null;
      quantity?: number;
      currency?: string;
    }) => {
      return addItem({
        productId: input.productId,
        productName: input.productName,
        productCode: input.productCode ?? null,
        productVariantId: input.productVariantId ?? null,
        variantLabel: input.variantLabel ?? null,
        quantity: input.quantity ?? 1,
        currency: input.currency ?? "",
        isCustom: false,
      });
    },
    [addItem],
  );

  const addCustomItem = useCallback(
    (input: {
      productName: string;
      quantity?: number;
      targetPrice?: string;
      currency?: string;
      specifications?: Record<string, string>;
    }) => {
      return addItem({
        productId: null,
        productVariantId: null,
        productName: input.productName,
        quantity: input.quantity ?? 1,
        targetPrice: input.targetPrice ?? "",
        currency: input.currency ?? "",
        specifications: input.specifications ?? {},
        isCustom: true,
      });
    },
    [addItem],
  );

  return {
    items,
    totalCount,
    totalQuantity,
    isFull,
    addItem,
    addCatalogProduct,
    addCustomItem,
    updateItem,
    removeItem,
    clearBasket,
  };
}