"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { usePublicProductsListQuery } from "../hooks/usePublicProducts";
import useProductQuery from "../hooks/useProductQuery";
import type {
  PublicProductListCategory,
  PublicProductListItem,
} from "../types/product.types";
import ActiveFilterChips from "./filters/ActiveFilterChips";
import MobileFilterDrawer from "./filters/MobileFilterDrawer";
import ProductFilters from "./filters/ProductFilters";
import ProductEmptyState from "./ProductEmptyState";
import ProductErrorState from "./ProductErrorState";
import ProductGrid from "./ProductGrid";
import ProductGridSkeleton from "./ProductGridSkeleton";
import ProductHero from "./ProductHero";
import ProductInquiryCta from "./ProductInquiryCta";
import ProductPagination from "./ProductPagination";
import ProductToolbar from "./ProductToolbar";

export default function ProductSection() {
  const router = useRouter();
  const {
    query,
    apiParams,
    isSearchTooShort,
    update,
    clear,
    ready,
  } = useProductQuery();

  const [drawer, setDrawer] = useState(false);
  const [debouncedSearch, setDebouncedSearch] = useState(apiParams.q ?? null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(apiParams.q ?? null);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [apiParams.q]);

  const effectiveParams = useMemo(
    () => ({
      ...apiParams,
      q: debouncedSearch,
    }),
    [apiParams, debouncedSearch],
  );

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = usePublicProductsListQuery(effectiveParams, ready);

  const items = useMemo(() => data?.items ?? [], [data?.items]);
  const hasNext = Boolean(data?.has_next && data?.next_cursor);

  const discoveredCategories = useMemo(() => {
    const map = new Map<string, PublicProductListCategory>();
    for (const item of items) {
      if (item.category?.category_id) {
        map.set(item.category.category_id, item.category);
      }
    }
    return Array.from(map.values()).sort((a, b) =>
      a.name.localeCompare(b.name),
    );
  }, [items]);

  const knownCursorsCount = Object.keys(query.cursors).length;
  const knownTotalPages = Math.max(
    query.page + (hasNext ? 1 : 0),
    knownCursorsCount,
  );

  function handleOpenProduct(product: PublicProductListItem) {
    router.push(`/product/${encodeURIComponent(product.product_id)}`);
  }

  function handleInquireProduct(product: PublicProductListItem) {
    const params = new URLSearchParams({
      productId: product.product_id,
      productName: product.name,
      source: "product_page",
    });
    router.push(`/contact-us?${params.toString()}#general-enquiry`);
  }

  function handlePageChange(targetPage: number) {
    const isAdvancingToNext =
      targetPage === query.page + 1 && Boolean(data?.next_cursor);

    update({
      page: targetPage,
      ...(isAdvancingToNext
        ? {
            nextPageCursor: {
              page: targetPage,
              cursor: data?.next_cursor ?? null,
            },
          }
        : {}),
    });

    gridRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  }

  return (
    <main className="w-full bg-background text-foreground">
      <ProductHero />

      <section
        id="product-collection"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:px-8"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="hidden lg:sticky lg:top-24 lg:block">
            <ProductFilters
              query={query}
              categories={discoveredCategories}
              onChange={update}
              onClear={clear}
            />
          </aside>

          <div ref={gridRef} className="min-w-0 scroll-mt-28">
            <ProductToolbar
              totalLoaded={items.length}
              hasNext={hasNext}
              isFetching={isFetching && !isLoading}
              search={query.search}
              isSearchTooShort={isSearchTooShort}
              sort={query.sort}
              onSearchChange={(search) => update({ search })}
              onSort={(sort) => update({ sort })}
              onFilters={() => setDrawer(true)}
            />

            <div className="my-5">
              <ActiveFilterChips
                query={query}
                categories={discoveredCategories}
                onChange={update}
              />
            </div>

            {isLoading || !ready ? (
              <ProductGridSkeleton />
            ) : isError ? (
              <ProductErrorState
                onAction={() => {
                  void refetch();
                }}
              />
            ) : items.length === 0 ? (
              <ProductEmptyState onAction={clear} />
            ) : (
              <ProductGrid
                products={items}
                isFetching={isFetching}
                onOpen={handleOpenProduct}
                onInquire={handleInquireProduct}
              />
            )}

            <ProductPagination
              page={query.page}
              hasNext={hasNext}
              hasPrevious={query.page > 1}
              knownTotalPages={knownTotalPages}
              disabled={isFetching}
              onChange={handlePageChange}
            />
          </div>
        </div>
      </section>

      <ProductInquiryCta />

      <MobileFilterDrawer
        open={drawer}
        categories={discoveredCategories}
        onClose={() => setDrawer(false)}
        query={query}
        onChange={update}
        onClear={clear}
      />
    </main>
  );
}