"use client";

import { useLanguage } from "@/src/providers";
import FilterGroup from "./FilterGroup";
import type { FilterProps } from "../../types/product-query.types";

export default function MaterialFilter({ query, onChange }: FilterProps) {
  const { t } = useLanguage();
  const options = t.productPage.materials ?? [];
  const selected = query.materials ?? [];

  const handleToggle = (id: string) => {
    const nextMaterials = selected.includes(id)
      ? selected.filter((item) => item !== id)
      : [...selected, id];

    onChange({
      materials: nextMaterials,
      page: 1,
    });
  };

  return (
    <FilterGroup
      title={t.productPage.materialsTitle}
      options={options}
      selected={selected}
      onToggle={handleToggle}
    />
  );
}