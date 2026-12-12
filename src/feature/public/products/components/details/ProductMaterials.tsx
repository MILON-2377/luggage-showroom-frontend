"use client";

import { Layers3 } from "lucide-react";
import { useLanguage } from "@/src/providers";
import type { PublicProductDetail } from "../../types/product.types";

type MaterialItem = {
  key: string;
  lookupId: string | null;
  label: string;
  description: string | null;
};

function getMaterialItems(
  product: PublicProductDetail,
  fallbackMaterials: Array<{ id: string; label: string }>,
  materialDescriptions: Record<string, string | undefined>,
): MaterialItem[] {
  const attrValues = product.attribute_values ?? [];

  const materialAttrs = attrValues
    .filter((attr) => {
      const slug = attr.attribute_slug?.toLowerCase() ?? "";
      const name = (attr.attribute_name ?? attr.custom_attribute_name ?? "")
        .toLowerCase()
        .trim();
      return (
        slug.includes("material") ||
        name.includes("material") ||
        name.includes("材质") ||
        name.includes("面料")
      );
    })
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

  const items: MaterialItem[] = [];

  for (const attr of materialAttrs) {
    const unitSuffix =
      attr.attribute_unit || attr.custom_attribute_unit
        ? ` (${attr.attribute_unit ?? attr.custom_attribute_unit})`
        : "";

    if (attr.selected_options?.length) {
      for (const opt of attr.selected_options) {
        const matched = fallbackMaterials.find((m) => m.id === opt.option_id);
        items.push({
          key: `${attr.id}:${opt.option_id}`,
          lookupId: opt.option_id,
          label: `${matched?.label ?? opt.label ?? opt.value}${unitSuffix}`,
          description:
            materialDescriptions[opt.option_id] ??
            materialDescriptions[opt.value] ??
            null,
        });
      }
    } else if (attr.option) {
      const matched = fallbackMaterials.find(
        (m) => m.id === attr.option?.option_id,
      );
      items.push({
        key: `${attr.id}:${attr.option.option_id}`,
        lookupId: attr.option.option_id,
        label: `${matched?.label ?? attr.option.label ?? attr.option.value}${unitSuffix}`,
        description:
          materialDescriptions[attr.option.option_id] ??
          materialDescriptions[attr.option.value] ??
          null,
      });
    } else if (attr.value) {
      const matched = fallbackMaterials.find((m) => m.id === attr.value);
      items.push({
        key: attr.id,
        lookupId: attr.value,
        label: `${matched?.label ?? attr.value}${unitSuffix}`,
        description: materialDescriptions[attr.value] ?? null,
      });
    }
  }

  return items;
}

export default function ProductMaterials({
  product,
}: {
  product: PublicProductDetail;
}) {
  const { t } = useLanguage();
  const c = t.productDetails;
  const fallbackMaterials: Array<{ id: string; label: string }> =
    t.productPage?.materials ?? [];
  const materialDescriptions: Record<string, string | undefined> =
    c.materialDescriptions ?? {};

  const materialItems = getMaterialItems(
    product,
    fallbackMaterials,
    materialDescriptions,
  );

  return (
    <div>
      <p className="mb-6 text-sm leading-8 text-secondary">{c.materialNote}</p>
      {materialItems.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {materialItems.map((item) => (
            <article
              key={item.key}
              className="rounded-2xl border border-accent/20 bg-background p-6 shadow-[0_15px_30px_-25px_rgba(0,0,0,.3)]"
            >
              <Layers3
                className="size-6 text-accent"
                strokeWidth={1}
                aria-hidden="true"
              />
              <h3 className="mt-5 font-serif text-2xl">{item.label}</h3>
              {item.description ? (
                <p className="mt-3 text-sm leading-7 text-secondary">
                  {item.description}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-accent/30 p-6 text-sm text-secondary">
          {c.pending}
        </p>
      )}
    </div>
  );
}