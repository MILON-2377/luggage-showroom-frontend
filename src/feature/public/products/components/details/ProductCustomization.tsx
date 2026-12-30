"use client";

import { Check, PenTool } from "lucide-react";
import { useLanguage } from "@/src/providers";
import type { PublicProductDetail } from "../../types/product.types";

type CustomizationItem = {
  key: string;
  label: string;
};

function getCustomizationItems(
  product: PublicProductDetail,
  fallbackOptions: Array<{ id: string; label: string }>,
): CustomizationItem[] {
  const attrValues = product.attribute_values ?? [];

  const customAttrs = attrValues
    .filter((attr) => {
      const slug = attr.attribute_slug?.toLowerCase() ?? "";
      const name = (attr.attribute_name ?? attr.custom_attribute_name ?? "")
        .toLowerCase()
        .trim();
      return (
        slug.includes("custom") ||
        name.includes("custom") ||
        name.includes("定制")
      );
    })
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  const items: CustomizationItem[] = [];

  for (const attr of customAttrs) {
    if (attr.selected_options?.length) {
      for (const opt of attr.selected_options) {
        const matched = fallbackOptions.find((v) => v.id === opt.option_id);
        items.push({
          key: `${attr.id}:${opt.option_id}`,
          label: matched?.label ?? opt.label ?? opt.value,
        });
      }
    } else if (attr.option) {
      const matched = fallbackOptions.find(
        (v) => v.id === attr.option?.option_id,
      );
      items.push({
        key: `${attr.id}:${attr.option.option_id}`,
        label: matched?.label ?? attr.option.label ?? attr.option.value,
      });
    } else if (attr.value) {
      items.push({
        key: attr.id,
        label: attr.value,
      });
    }
  }

  return items;
}

export default function ProductCustomization({
  product,
}: {
  product: PublicProductDetail;
}) {
  const { t } = useLanguage();
  const c = t.productDetails;
  const fallbackOptions: Array<{ id: string; label: string }> =
    t.productPage?.customization ?? [];

  const customizationItems = getCustomizationItems(product, fallbackOptions);

  return (
    <div>
      <p className="text-sm leading-8 text-secondary">{c.customNote}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {customizationItems.length > 0 ? (
          customizationItems.map((item) => (
            <div
              key={item.key}
              className="rounded-2xl border border-accent/20 bg-background p-5"
            >
              <PenTool
                className="size-5 text-accent"
                strokeWidth={1.2}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-xl">{item.label}</h3>
            </div>
          ))
        ) : (
          <p className="text-sm text-secondary">{c.pending}</p>
        )}
      </div>
      <ol className="mt-8 grid gap-4 sm:grid-cols-3">
        {c.steps.map((step, i) => (
          <li key={step} className="border-t border-border pt-4">
            <p
              aria-hidden="true"
              className="font-serif text-2xl italic text-accent"
            >
              0{i + 1}
            </p>
            <p className="mt-3 flex items-start gap-2 text-xs leading-7 text-secondary">
              <Check
                className="mt-1 size-3 shrink-0 text-accent"
                aria-hidden="true"
              />
              {step}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}