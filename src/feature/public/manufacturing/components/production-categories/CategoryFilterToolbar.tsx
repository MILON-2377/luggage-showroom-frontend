"use client";

import type { RefObject } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Search } from "@/src/components/ui/search";
import { Button } from "@/src/components/ui/button";
import { Checkbox } from "@/src/components/ui/checkbox";
import type { ManufacturingCopy, ProductionGroup } from "../../types/manufacturing.types";
import type { PublicProductCategoryTreeItem } from "../../types/category.types";
import { PRODUCTION_GROUPS } from "./category-catalog.helpers";

interface CategoryFilterToolbarProps {
  copy: ManufacturingCopy;
  categories: PublicProductCategoryTreeItem[];
  selected: string;
  query: string;
  filters: ProductionGroup[];
  direction: string;
  visibleCount: number;
  hasLocalItems: boolean;
  allowLocalPreview: boolean;
  pickerRef: RefObject<HTMLInputElement | null>;
  onQueryChange: (value: string) => void;
  onToggleGroup: (group: ProductionGroup, checked: boolean) => void;
  onDirectionChange: (id: string) => void;
  onFilesSelected: (files: FileList | null) => void;
  onClearLocal: () => void;
  onReset: () => void;
}

export default function CategoryFilterToolbar({
  copy,
  categories,
  selected,
  query,
  filters,
  direction,
  visibleCount,
  hasLocalItems,
  allowLocalPreview,
  pickerRef,
  onQueryChange,
  onToggleGroup,
  onDirectionChange,
  onFilesSelected,
  onClearLocal,
  onReset,
}: CategoryFilterToolbarProps) {
  const c = copy.categories;
  const p = copy.photos;

  return (
    <>
      <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_auto]">
        <Search
          value={query}
          onChange={onQueryChange}
          label={c.search}
          placeholder={c.search}
          clearLabel={c.clear}
          submitLabel={c.submit}
          showSubmit={false}
        />

        {allowLocalPreview && (
          <div>
            <input
              ref={pickerRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
              multiple
              className="hidden"
              onChange={(event) => onFilesSelected(event.currentTarget.files)}
              aria-label={p.preview}
            />
            <Button variant="outline" size="lg" onClick={() => pickerRef.current?.click()}>
              <Plus className="size-4" />
              {p.preview}
            </Button>
          </div>
        )}
      </div>

      {allowLocalPreview && (
        <p className="mt-3 text-sm leading-7 text-secondary">{p.previewNote}</p>
      )}

      <fieldset className="mt-6 flex flex-wrap gap-5">
        <legend className="sr-only">{c.filter}</legend>
        {PRODUCTION_GROUPS.map((group) => (
          <label key={group} className="flex cursor-pointer items-center gap-2 text-sm">
            <Checkbox
              checked={filters.includes(group)}
              onCheckedChange={(checked) => onToggleGroup(group, Boolean(checked))}
            />
            {c.groups[group]}
          </label>
        ))}
      </fieldset>

      <div className="mt-7 flex gap-2 overflow-x-auto pb-3">
        <Button
          variant={direction === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => onDirectionChange("all")}
        >
          {p.all}
        </Button>

        {categories.map((cat) => {
          const isCurrent = direction === cat.category_id || selected === cat.category_id;
          return (
            <Button
              key={cat.category_id}
              size="sm"
              variant={isCurrent ? "default" : "outline"}
              onClick={() => onDirectionChange(cat.category_id)}
            >
              {c.items[cat.category_id]?.name ?? cat.name}
            </Button>
          );
        })}
      </div>

      <div className="my-7 flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-secondary">
          {p.counter}: {visibleCount}
        </p>

        <div className="flex flex-wrap gap-2">
          {hasLocalItems && (
            <Button size="sm" variant="ghost" onClick={onClearLocal}>
              <Trash2 className="size-4" />
              {p.clearPreview}
            </Button>
          )}
          <Button size="sm" variant="ghost" onClick={onReset}>
            {c.reset}
          </Button>
        </div>
      </div>
    </>
  );
}