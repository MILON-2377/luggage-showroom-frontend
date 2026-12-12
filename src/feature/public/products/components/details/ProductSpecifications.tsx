"use client";

import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/src/components/ui/table";
import { useLanguage } from "@/src/providers";
import type {
  PublicProductDetail,
  PublicProductDetailAttributeValue,
} from "../../types/product.types";

function formatAttributeDisplay(
  attr: PublicProductDetailAttributeValue,
  fallbackOptions?: Array<{ id: string; label: string }>,
  nameMap?: Record<string, string | undefined>,
): string {
  const unit = attr.attribute_unit ?? attr.custom_attribute_unit ?? "";
  const appendUnit = (val: string) => (unit ? `${val} ${unit}` : val);

  if (attr.selected_options?.length) {
    return attr.selected_options
      .map((opt) => {
        const matched = fallbackOptions?.find((o) => o.id === opt.option_id);
        const raw = matched?.label ?? opt.label ?? opt.value;
        return nameMap?.[opt.option_id] ?? nameMap?.[opt.value] ?? raw;
      })
      .filter(Boolean)
      .join(" / ");
  }

  if (attr.option) {
    const matched = fallbackOptions?.find(
      (o) => o.id === attr.option?.option_id,
    );
    const raw = matched?.label ?? attr.option.label ?? attr.option.value;
    return appendUnit(
      nameMap?.[attr.option.option_id] ?? nameMap?.[attr.option.value] ?? raw,
    );
  }

  if (attr.value) {
    const matched = fallbackOptions?.find((o) => o.id === attr.value);
    const raw = matched?.label ?? attr.value;
    return appendUnit(nameMap?.[attr.value] ?? raw);
  }

  return "";
}

function findAttributeValue(
  attrValues: PublicProductDetailAttributeValue[],
  slugs: string[],
  keywords: string[],
): PublicProductDetailAttributeValue | undefined {
  return attrValues.find((attr) => {
    const slug = (attr.attribute_slug ?? "").toLowerCase();
    if (slugs.includes(slug)) return true;

    const label = (
      attr.attribute_name ??
      attr.custom_attribute_name ??
      ""
    ).toLowerCase();
    return keywords.some((kw) => label.includes(kw));
  });
}

export default function ProductSpecifications({
  product,
}: {
  product: PublicProductDetail;
}) {
  const { t } = useLanguage();
  const c = t.productDetails;
  const p = t.productPage;

  const attrValues = [...(product.attribute_values ?? [])].sort(
    (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0),
  );

  const categoryLabel =
    p?.categories?.find(
      (v) => v.id === product.category.slug || v.id === product.category.category_id,
    )?.label ||
    product.category.name ||
    c.pending;

  const materialAttr = findAttributeValue(
    attrValues,
    ["material", "materials"],
    ["material", "材质", "面料"],
  );
  const materialValue = materialAttr
    ? formatAttributeDisplay(materialAttr, p?.materials, c.materialDescriptions) ||
      c.pending
    : c.pending;

  const closureAttr = findAttributeValue(
    attrValues,
    ["closure"],
    ["closure", "开合", "拉链"],
  );
  const closureValue = closureAttr
    ? formatAttributeDisplay(closureAttr, undefined, c.closureNames) || c.pending
    : c.pending;

  const liningAttr = findAttributeValue(
    attrValues,
    ["lining"],
    ["lining", "内衬"],
  );
  const liningValue = liningAttr
    ? formatAttributeDisplay(liningAttr, undefined, c.liningNames) || c.pending
    : c.pending;

  const dimensionsAttr = findAttributeValue(
    attrValues,
    ["dimensions", "dimension", "size"],
    ["dimension", "size", "尺寸"],
  );
  const dimensionsValue = dimensionsAttr
    ? formatAttributeDisplay(dimensionsAttr) || c.pending
    : c.pending;

  const weightAttr = findAttributeValue(
    attrValues,
    ["weight", "weight_grams"],
    ["weight", "重量"],
  );
  const weightValue = weightAttr
    ? formatAttributeDisplay(weightAttr) || c.pending
    : c.pending;

  const leadTimeAttr = findAttributeValue(
    attrValues,
    ["lead_time", "lead_time_days"],
    ["lead time", "交期", "货期"],
  );
  const leadTimeValue = leadTimeAttr
    ? formatAttributeDisplay(leadTimeAttr) || c.pending
    : c.pending;

  const moqValue =
    product.minimum_order_quantity !== undefined
      ? String(product.minimum_order_quantity)
      : c.pending;

  const rows: Array<[string, string]> = [
    [c.productFamily, categoryLabel],
    [c.materialLabel, materialValue],
    [c.closure, closureValue],
    [c.lining, liningValue],
    [c.dimensions, dimensionsValue],
    [c.weight, weightValue],
    [c.minimumOrder, moqValue],
    [c.leadTime, leadTimeValue],
  ];

  return (
    <div>
      <p className="mb-5 text-sm leading-8 text-secondary">{c.specNote}</p>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{c.specification}</TableHead>
            <TableHead>{c.value}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([label, value]) => (
            <TableRow key={label}>
              <TableCell className="w-1/3 min-w-36 text-xs text-secondary">
                {label}
              </TableCell>
              <TableCell className="text-xs leading-7">{value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}