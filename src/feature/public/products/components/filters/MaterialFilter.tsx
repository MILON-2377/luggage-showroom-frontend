"use client";

import { useLanguage } from "@/src/providers";
import FilterGroup from "./FilterGroup";
import type { FilterProps } from "../../types/product-query.types";

export default function MaterialFilter({ query, onChange }: FilterProps) {
  const { t } = useLanguage();
  const options = t.productPage.materials ?? [];
  const selected: string[] = [];

  const handleToggle = (id: string) => {
    const nextSearch = query.search.includes(id)
      ? query.search
          .split(/\s+/)
          .filter((token) => token !== id)
          .join(" ")
          .trim()
      : `${query.search} ${id}`.trim();

    onChange({
      search: nextSearch,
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