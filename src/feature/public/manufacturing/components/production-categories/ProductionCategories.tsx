"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { useManufacturingCategories } from "../../hooks/useManufacturingCategories";
import type { CopyProps, ProductionGroup } from "../../types/manufacturing.types";
import { ManufacturingBlock, ManufacturingHeading } from "../shared/ManufacturingUi";
import CategoryCatalogGrid from "./CategoryCatalogGrid";
import CategoryDetailDrawer from "./CategoryDetailDrawer";
import CategoryFilterToolbar from "./CategoryFilterToolbar";
import {
  flattenCategories,
  mapCategoriesToCatalogItems,
  type CategoryCatalogItem,
} from "./category-catalog.helpers";

export default function ProductionCategories({
  copy,
  selected,
  onSelect,
  allowLocalPreview = false,
}: CopyProps & {
  selected: string;
  onSelect: (id: string) => void;
  allowLocalPreview?: boolean;
}) {
  const c = copy.categories;
  const p = copy.photos;

  const pickerRef = useRef<HTMLInputElement>(null);
  const objectUrlsRef = useRef<string[]>([]);
  const detailRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<ProductionGroup[]>([]);
  const [direction, setDirection] = useState("all");
  const [localItems, setLocalItems] = useState<CategoryCatalogItem[]>([]);
  const [focus, setFocus] = useState<CategoryCatalogItem | null>(null);
  const [limit, setLimit] = useState(Number.MAX_SAFE_INTEGER);
  const [notice, setNotice] = useState("");

  const {
    data: categoryResponse,
    isLoading,
    isError,
    error,
    refetch,
  } = useManufacturingCategories({ page: 1, page_size: 50 });

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const allCategories = useMemo(
    () => flattenCategories(categoryResponse?.items ?? []),
    [categoryResponse?.items],
  );

  const apiItems = useMemo(
    () => mapCategoriesToCatalogItems(allCategories, p.names, c.items),
    [allCategories, c.items, p.names],
  );

  const catalogItems = useMemo(() => [...apiItems, ...localItems], [apiItems, localItems]);

  const normalizedQuery = query.trim().toLocaleLowerCase();

  const visible = useMemo(
    () =>
      catalogItems.filter((item) => {
        const matchesDirection = direction === "all" || item.categoryIds.includes(direction);
        const matchesGroup =
          !filters.length || (item.group !== null && filters.includes(item.group));
        const haystack = `${item.name} ${item.slug} ${item.description ?? ""}`.toLocaleLowerCase();
        const matchesQuery = !normalizedQuery || haystack.includes(normalizedQuery);
        return matchesDirection && matchesGroup && matchesQuery;
      }),
    [catalogItems, direction, filters, normalizedQuery],
  );

  function revokeLocalUrls() {
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current = [];
  }

  function handleFilesSelected(files: FileList | null) {
    if (!files) return;
    const supported = Array.from(files)
      .filter((file) => /^image\/(png|jpeg|webp|avif|gif)$/.test(file.type))
      .slice(0, 40);

    if (!supported.length) {
      setNotice(p.noFiles);
      return;
    }

    revokeLocalUrls();
    const next: CategoryCatalogItem[] = supported.map((file, index) => {
      const src = URL.createObjectURL(file);
      objectUrlsRef.current.push(src);
      return {
        id: `local-${index}`,
        src,
        categoryIds: [],
        kind: "local",
        name: file.name.replace(/\.[^.]+$/, ""),
        description: null,
        slug: `local-${index}`,
        childrenCount: 0,
        group: null,
        hasMedia: true,
      };
    });

    setLocalItems(next);
    setFocus(null);
    setDirection("all");
    setFilters([]);
    setQuery("");
    setLimit(catalogItems.length + 40);
    setNotice(files.length > 40 ? p.limit : p.previewNote);
  }

  function handleSelectItem(item: CategoryCatalogItem) {
    setFocus(item);
    if (item.categoryIds[0]) {
      onSelect(item.categoryIds[0]);
    }
    requestAnimationFrame(() =>
      detailRef.current?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "nearest",
      }),
    );
  }

  const activeCategoryName =
    direction !== "all"
      ? allCategories.find((cat) => cat.category_id === direction)?.name ??
        c.items[direction]?.name ??
        direction
      : p.photos;

  return (
    <ManufacturingBlock id="production-categories">
      <ManufacturingHeading
        eyebrow={p.eyebrow}
        title={p.title}
        description={p.description}
      />

      <CategoryFilterToolbar
        copy={copy}
        categories={allCategories}
        selected={selected}
        query={query}
        filters={filters}
        direction={direction}
        visibleCount={visible.length}
        hasLocalItems={localItems.length > 0}
        allowLocalPreview={allowLocalPreview}
        pickerRef={pickerRef}
        onQueryChange={(value) => {
          setQuery(value);
          setLimit(Number.MAX_SAFE_INTEGER);
        }}
        onToggleGroup={(group, checked) => {
          setFilters((values) =>
            checked
              ? [...new Set([...values, group])]
              : values.filter((value) => value !== group),
          );
          setLimit(Number.MAX_SAFE_INTEGER);
        }}
        onDirectionChange={(id) => {
          setDirection(id);
          if (id !== "all") onSelect(id);
          setLimit(Number.MAX_SAFE_INTEGER);
        }}
        onFilesSelected={handleFilesSelected}
        onClearLocal={() => {
          revokeLocalUrls();
          setLocalItems([]);
          setFocus(null);
          setNotice("");
        }}
        onReset={() => {
          setQuery("");
          setFilters([]);
          setDirection("all");
          setLimit(Number.MAX_SAFE_INTEGER);
        }}
      />

      {notice && (
        <p role="status" className="mb-4 text-sm text-secondary">
          {notice}
        </p>
      )}

      <CategoryCatalogGrid
        copy={copy}
        items={visible.slice(0, limit)}
        totalVisible={visible.length}
        focusedId={focus?.id ?? null}
        activeCategoryName={activeCategoryName}
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={() => refetch()}
        onSelectItem={handleSelectItem}
        onShowAll={() => setLimit(visible.length)}
      />

      <CategoryDetailDrawer
        copy={copy}
        focus={focus}
        detailRef={detailRef}
        onClose={() => setFocus(null)}
      />
    </ManufacturingBlock>
  );
}