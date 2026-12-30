"use client";

import { useLanguage } from "@/src/providers";

import type { PublicProductDetailVariant } from "../../types/product.types";

interface ProductVariantSelectorProps {
    variants: PublicProductDetailVariant[];
    selectedVariantId: string | null;
    defaultCurrency: string | null;
    onSelect: (variantId: string | null) => void;
}

export default function ProductVariantSelector({
    variants,
    selectedVariantId,
    defaultCurrency,
    onSelect,
}: ProductVariantSelectorProps) {
    const { locale } = useLanguage();
    const isZh = locale === "zh";

    if (!variants.length) return null;

    return (
        <div className="mt-5 rounded-2xl border border-accent/20 bg-surface p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {isZh ? "可选规格 / 型号" : "Available Variants"}
                </span>
                {selectedVariantId && (
                    <button
                        type="button"
                        onClick={() => onSelect(null)}
                        className="text-[11px] text-secondary underline-offset-4 hover:text-primary hover:underline"
                    >
                        {isZh ? "清除选择" : "Clear selection"}
                    </button>
                )}
            </div>

            <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {variants.map((variant) => {
                    const isSelected = variant.id === selectedVariantId;
                    const addPrice = Number(variant.additional_price);
                    const currency = variant.currency || defaultCurrency || "USD";

                    return (
                        <button
                            key={variant.id}
                            type="button"
                            onClick={() => onSelect(isSelected ? null : variant.id)}
                            aria-pressed={isSelected}
                            className={`flex flex-col items-start rounded-xl border px-4 py-3 text-left transition-colors ${isSelected
                                    ? "border-accent bg-accent/10 text-primary"
                                    : "border-border bg-background/60 text-primary hover:border-accent/40"
                                }`}
                        >
                            <div className="flex w-full items-center justify-between gap-2">
                                <span className="text-xs font-medium">{variant.name}</span>
                                {addPrice > 0 && (
                                    <span className="font-mono text-[11px] text-accent tabular-nums">
                                        +{currency} {addPrice.toFixed(2)}
                                    </span>
                                )}
                            </div>

                            <span className="mt-1 text-[11px] text-secondary">
                                {variant.variant_type}: {variant.variant_value}
                            </span>

                            <span className="mt-1 font-mono text-[10px] text-secondary/80">
                                SKU: {variant.sku}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}