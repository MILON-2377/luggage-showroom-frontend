"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import { MAX_INQUIRY_ITEMS } from "../schemas/inquiry.schema";
import type { InquiryBasketItem } from "../types/inquiry.types";

const BASKET_STORAGE_KEY = "yifan_public_inquiry_basket_v1";

export interface AddInquiryBasketItemInput {
    productId?: string | null;
    productVariantId?: string | null;
    productName: string;
    productCode?: string | null;
    variantLabel?: string | null;
    quantity?: number;
    targetPrice?: string;
    currency?: string;
    specifications?: Record<string, string>;
    isCustom?: boolean;
}

export interface InquiryBasketContextValue {
    items: InquiryBasketItem[];
    totalCount: number;
    totalQuantity: number;
    isFull: boolean;
    addItem: (input: AddInquiryBasketItemInput) => {
        ok: boolean;
        reason?: "max_items";
    };
    updateItem: (
        basketItemId: string,
        patch: Partial<
            Pick<
                InquiryBasketItem,
                | "productName"
                | "quantity"
                | "targetPrice"
                | "currency"
                | "specifications"
            >
        >,
    ) => void;
    removeItem: (basketItemId: string) => void;
    clearBasket: () => void;
}

const InquiryBasketContext = createContext<InquiryBasketContextValue | null>(
    null,
);

function createBasketItemId(): string {
    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {
        return crypto.randomUUID();
    }
    return `inq_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function clampQuantity(value: unknown): number {
    const num = Math.floor(Number(value));
    if (!Number.isFinite(num) || num < 1) return 1;
    return Math.min(1_000_000, num);
}

function readStoredBasket(): InquiryBasketItem[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = window.localStorage.getItem(BASKET_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
            .filter(
                (entry): entry is InquiryBasketItem =>
                    Boolean(entry) &&
                    typeof entry.basketItemId === "string" &&
                    typeof entry.productName === "string",
            )
            .slice(0, MAX_INQUIRY_ITEMS)
            .map((entry) => ({
                ...entry,
                quantity: clampQuantity(entry.quantity),
                targetPrice: typeof entry.targetPrice === "string" ? entry.targetPrice : "",
                currency:
                    typeof entry.currency === "string" ? entry.currency.toUpperCase() : "",
                specifications:
                    entry.specifications && typeof entry.specifications === "object"
                        ? entry.specifications
                        : {},
            }));
    } catch {
        return [];
    }
}

function writeStoredBasket(items: InquiryBasketItem[]) {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(items));
    } catch {
        // Ignore storage quota or private mode errors
    }
}

export function InquiryBasketProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<InquiryBasketItem[]>(() =>
        readStoredBasket(),
    );

    useEffect(() => {
        writeStoredBasket(items);
    }, [items]);

    useEffect(() => {
        function handleStorage(event: StorageEvent) {
            if (event.key === BASKET_STORAGE_KEY) {
                setItems(readStoredBasket());
            }
        }
        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    const addItem = useCallback(
        (input: AddInquiryBasketItemInput): { ok: boolean; reason?: "max_items" } => {
            const normalizedProductId = input.productId?.trim() || null;
            const normalizedVariantId = input.productVariantId?.trim() || null;
            const qtyToAdd = clampQuantity(input.quantity ?? 1);

            let result: { ok: boolean; reason?: "max_items" } = { ok: true };

            setItems((prev) => {
                if (normalizedProductId) {
                    const existingIndex = prev.findIndex(
                        (item) =>
                            item.productId === normalizedProductId &&
                            (item.productVariantId ?? null) === normalizedVariantId,
                    );

                    if (existingIndex !== -1) {
                        const updated = [...prev];
                        const current = updated[existingIndex];
                        updated[existingIndex] = {
                            ...current,
                            quantity: clampQuantity(current.quantity + qtyToAdd),
                        };
                        return updated;
                    }
                }

                if (prev.length >= MAX_INQUIRY_ITEMS) {
                    result = { ok: false, reason: "max_items" };
                    return prev;
                }

                const newItem: InquiryBasketItem = {
                    basketItemId: createBasketItemId(),
                    productId: normalizedProductId,
                    productVariantId: normalizedProductId ? normalizedVariantId : null,
                    productName: input.productName.trim(),
                    productCode: input.productCode?.trim() || null,
                    variantLabel: input.variantLabel?.trim() || null,
                    quantity: qtyToAdd,
                    targetPrice: input.targetPrice?.trim() || "",
                    currency: (input.currency || "").trim().toUpperCase(),
                    specifications: input.specifications ? { ...input.specifications } : {},
                    isCustom: Boolean(input.isCustom ?? !normalizedProductId),
                };

                return [...prev, newItem];
            });

            return result;
        },
        [],
    );

    const updateItem = useCallback(
        (
            basketItemId: string,
            patch: Partial<
                Pick<
                    InquiryBasketItem,
                    | "productName"
                    | "quantity"
                    | "targetPrice"
                    | "currency"
                    | "specifications"
                >
            >,
        ) => {
            setItems((prev) =>
                prev.map((item) => {
                    if (item.basketItemId !== basketItemId) return item;
                    return {
                        ...item,
                        ...(patch.productName !== undefined
                            ? { productName: patch.productName }
                            : {}),
                        ...(patch.quantity !== undefined
                            ? { quantity: clampQuantity(patch.quantity) }
                            : {}),
                        ...(patch.targetPrice !== undefined
                            ? { targetPrice: patch.targetPrice }
                            : {}),
                        ...(patch.currency !== undefined
                            ? { currency: patch.currency.toUpperCase() }
                            : {}),
                        ...(patch.specifications !== undefined
                            ? { specifications: patch.specifications }
                            : {}),
                    };
                }),
            );
        },
        [],
    );

    const removeItem = useCallback((basketItemId: string) => {
        setItems((prev) =>
            prev.filter((item) => item.basketItemId !== basketItemId),
        );
    }, []);

    const clearBasket = useCallback(() => {
        setItems([]);
    }, []);

    const value = useMemo<InquiryBasketContextValue>(() => {
        const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
        return {
            items,
            totalCount: items.length,
            totalQuantity,
            isFull: items.length >= MAX_INQUIRY_ITEMS,
            addItem,
            updateItem,
            removeItem,
            clearBasket,
        };
    }, [items, addItem, updateItem, removeItem, clearBasket]);

    return (
        <InquiryBasketContext.Provider value={value}>
            {children}
        </InquiryBasketContext.Provider>
    );
}

export function useInquiryBasketContext(): InquiryBasketContextValue {
    const ctx = useContext(InquiryBasketContext);
    if (!ctx) {
        throw new Error(
            "useInquiryBasketContext must be used within an InquiryBasketProvider.",
        );
    }
    return ctx;
}