"use client";

import { useLanguage } from "@/src/providers";
import FilterGroup from "./FilterGroup";
import type { FilterProps } from "../../types/product-query.types";

export default function CustomizationFilter({ query, onChange }: FilterProps) {
  const { t } = useLanguage();
  const options = t.productPage.customization;
  const selected: string[] = [];

  return (
    <FilterGroup
      title={t.productPage.customizationTitle}
      options={options}
      selected={selected}
      onToggle={(id) => {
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
      }}
    />
  );
}