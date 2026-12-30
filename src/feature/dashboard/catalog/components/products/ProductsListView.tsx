"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useAuth } from "@/src/providers/AuthProvider";
import { Input } from "@/src/components/ui/input";
import { FormSelect, type SelectOption } from "@/src/feature/common/components";

import {
    collectLifecycleErrors,
    useProductLifecycleMutation,
} from "../../hooks/useProductLifecycle";
import { useProductsPageQuery } from "../../hooks/useProducts";
import type { ProductLifecycleAction } from "../../types/product-lifecycle.types";
import type {
    ProductSortField,
    RecordStatus,
    SortDirection,
} from "../../types/product.types";
import {
    CatalogErrorState,
    CatalogLoadingState,
    CatalogSkeleton,
} from "../shared";
import { ProductBulkActionBar } from "./ProductBulkActionBar";
import { ProductRow } from "./ProductRow";

const STATUS_FILTER_OPTIONS: readonly SelectOption[] = [
    { label: "All Statuses", value: "" },
    { label: "Draft", value: "draft" },
    { label: "Published", value: "published" },
    { label: "Archived", value: "archived" },
];

const FEATURED_FILTER_OPTIONS: readonly SelectOption[] = [
    { label: "All Products", value: "" },
    { label: "Featured Only", value: "true" },
    { label: "Non-Featured", value: "false" },
];

const SORT_FIELD_OPTIONS: readonly SelectOption[] = [
    { label: "Display Order", value: "display_order" },
    { label: "Updated Date", value: "updated_at" },
    { label: "Created Date", value: "created_at" },
    { label: "Name", value: "name" },
];

const SORT_DIRECTION_OPTIONS: readonly SelectOption[] = [
    { label: "Ascending", value: "asc" },
    { label: "Descending", value: "desc" },
];

export function ProductsListView() {
    const { user } = useAuth();
    const canUpdate = user?.roles.includes("super_admin") || user?.permissions.includes("products:update") || false;
    const canCreate = user?.roles.includes("super_admin") || user?.permissions.includes("products:create") || false;
    const [page, setPage] = useState<number>(1);
    const [pageSize] = useState<number>(20);
    const [searchInput, setSearchInput] = useState<string>("");
    const [appliedSearch, setAppliedSearch] = useState<string | null>(null);
    const [statusFilter, setStatusFilter] = useState<string>("");
    const [featuredFilter, setFeaturedFilter] = useState<string>("");
    const [categoryIdFilter, setCategoryIdFilter] = useState<string>("");
    const [sortBy, setSortBy] = useState<ProductSortField>("display_order");
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [lifecycleFeedbackError, setLifecycleFeedbackError] = useState<string | null>(
        null,
    );
    const [activeRowActionKey, setActiveRowActionKey] = useState<string | null>(null);
    const [activeBulkAction, setActiveBulkAction] =
        useState<ProductLifecycleAction | null>(null);

    const parsedFeatured: boolean | null =
        featuredFilter === "true"
            ? true
            : featuredFilter === "false"
                ? false
                : null;

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useProductsPageQuery({
        page,
        page_size: pageSize,
        search: appliedSearch,
        status: (statusFilter || null) as RecordStatus | null,
        category_id: categoryIdFilter.trim() || null,
        is_featured: parsedFeatured,
        sort_by: sortBy,
        sort_direction: sortDirection,
    });

    const lifecycleMutation = useProductLifecycleMutation();

    const visibleItems = useMemo(() => data?.items ?? [], [data?.items]);
    const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

    const allVisibleSelected =
        visibleItems.length > 0 &&
        visibleItems.every((item) => selectedSet.has(item.product_id));

    function toggleSelectRow(productId: string) {
        setSelectedIds((prev) =>
            prev.includes(productId)
                ? prev.filter((id) => id !== productId)
                : [...prev, productId],
        );
    }

    function toggleSelectAllVisible() {
        if (allVisibleSelected) {
            const visibleIds = new Set(visibleItems.map((i) => i.product_id));
            setSelectedIds((prev) => prev.filter((id) => !visibleIds.has(id)));
        } else {
            setSelectedIds((prev) => {
                const next = new Set(prev);
                for (const item of visibleItems) {
                    next.add(item.product_id);
                }
                return Array.from(next);
            });
        }
    }

    async function handleSingleAction(
        productId: string,
        action: ProductLifecycleAction,
    ) {
        setLifecycleFeedbackError(null);
        const key = `${productId}:${action}`;
        setActiveRowActionKey(key);

        try {
            const response = await lifecycleMutation.mutateAsync({
                action,
                payload: { product_ids: [productId] },
            });
            const itemErrors = collectLifecycleErrors(response);
            if (itemErrors.length > 0) {
                setLifecycleFeedbackError(itemErrors.join(" "));
            }
        } catch (err) {
            const message =
                err instanceof Error && err.message.trim()
                    ? err.message
                    : `Failed to ${action} product.`;
            setLifecycleFeedbackError(message);
        } finally {
            setActiveRowActionKey(null);
        }
    }

    async function handleBulkAction(
        action: ProductLifecycleAction,
        productIds: string[],
    ) {
        if (productIds.length === 0) return;

        setLifecycleFeedbackError(null);
        setActiveBulkAction(action);

        const batchIds = productIds.slice(0, 100);

        try {
            const response = await lifecycleMutation.mutateAsync({
                action,
                payload: { product_ids: batchIds },
            });

            const failedIds = new Set(
                response.items
                    .filter((entry) => !entry.success)
                    .map((entry) => entry.product_id),
            );

            setSelectedIds((prev) =>
                prev.filter(
                    (id) => !batchIds.includes(id) || failedIds.has(id),
                ),
            );

            const itemErrors = collectLifecycleErrors(response);
            if (itemErrors.length > 0) {
                setLifecycleFeedbackError(itemErrors.join(" "));
            }
        } catch (err) {
            const message =
                err instanceof Error && err.message.trim()
                    ? err.message
                    : `Failed to ${action} selected products.`;
            setLifecycleFeedbackError(message);
        } finally {
            setActiveBulkAction(null);
        }
    }

    function handleSearchSubmit(e: React.FormEvent) {
        e.preventDefault();
        setPage(1);
        setAppliedSearch(searchInput.trim() || null);
    }

    function handleResetFilters() {
        setPage(1);
        setSearchInput("");
        setAppliedSearch(null);
        setStatusFilter("");
        setFeaturedFilter("");
        setCategoryIdFilter("");
        setSortBy("display_order");
        setSortDirection("asc");
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-lg font-semibold text-[var(--foreground)]">
                        Products
                    </h1>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Manage catalog products, pricing tiers, variants, and linked media.
                    </p>
                </div>

                {canCreate && <Link href="/dashboard/catalog/products/new">
                    <Button type="button" size="sm">
                        <Plus className="mr-1.5 size-4" aria-hidden="true" />
                        New Product
                    </Button>
                </Link>}
            </div>

            {lifecycleFeedbackError && (
                <CatalogErrorState
                    variant="banner"
                    error={lifecycleFeedbackError}
                    fallbackMessage={lifecycleFeedbackError}
                />
            )}

            <form
                onSubmit={handleSearchSubmit}
                className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
            >
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="relative sm:col-span-2">
                        <Search
                            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
                            aria-hidden="true"
                        />
                        <Input
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Search by code, name, or slug..."
                            className="pl-8"
                        />
                    </div>

                    <FormSelect
                        value={statusFilter}
                        onChange={(value) => {
                            setPage(1);
                            setStatusFilter(value);
                        }}
                        options={STATUS_FILTER_OPTIONS}
                        aria-label="Filter by status"
                    />

                    <FormSelect
                        value={featuredFilter}
                        onChange={(value) => {
                            setPage(1);
                            setFeaturedFilter(value);
                        }}
                        options={FEATURED_FILTER_OPTIONS}
                        aria-label="Filter by featured state"
                    />

                    <Input
                        value={categoryIdFilter}
                        onChange={(e) => {
                            setPage(1);
                            setCategoryIdFilter(e.target.value);
                        }}
                        placeholder="Category UUID filter"
                        aria-label="Filter by category ID"
                    />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <FormSelect
                            value={sortBy}
                            onChange={(value) => {
                                setPage(1);
                                setSortBy(value as ProductSortField);
                            }}
                            options={SORT_FIELD_OPTIONS}
                            aria-label="Sort by field"
                        />
                        <FormSelect
                            value={sortDirection}
                            onChange={(value) => {
                                setPage(1);
                                setSortDirection(value as SortDirection);
                            }}
                            options={SORT_DIRECTION_OPTIONS}
                            aria-label="Sort direction"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleResetFilters}
                        >
                            Reset
                        </Button>
                        <Button type="submit" variant="outline" size="sm">
                            Apply Filters
                        </Button>
                    </div>
                </div>
            </form>

            {isFetching && !isLoading && (
                <CatalogLoadingState variant="inline" message="Refreshing products..." />
            )}

            {isLoading ? (
                <CatalogSkeleton variant="table" rows={6} />
            ) : isError ? (
                <CatalogErrorState
                    error={error}
                    fallbackMessage="Unable to load catalog products."
                    onRetry={() => {
                        void refetch();
                    }}
                />
            ) : visibleItems.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                        No products found
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        Adjust search or filter criteria, or create a new catalog product.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {canUpdate && <ProductBulkActionBar
                        selectedIds={selectedIds}
                        onClearSelection={() => setSelectedIds([])}
                        onBulkAction={(action, productIds) => {
                            void handleBulkAction(action, productIds);
                        }}
                        isMutating={lifecycleMutation.isPending}
                        activeBulkAction={activeBulkAction}
                    />}

                    <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                        <table className="w-full border-collapse text-left text-xs">
                            <thead>
                                <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                                    {canUpdate && <th className="w-10 px-4 py-3">
                                        <input
                                            type="checkbox"
                                            checked={allVisibleSelected}
                                            onChange={toggleSelectAllVisible}
                                            aria-label="Select all visible products"
                                            className="size-4 cursor-pointer rounded border-[var(--border)] accent-[#e2c387]"
                                        />
                                    </th>}
                                    <th className="px-4 py-3 font-medium">Product</th>
                                    <th className="px-4 py-3 font-medium">Code</th>
                                    <th className="px-4 py-3 font-medium">Category</th>
                                    <th className="px-4 py-3 font-medium">Starting Price</th>
                                    <th className="px-4 py-3 font-medium">Status</th>
                                    <th className="px-4 py-3 font-medium">Order</th>
                                    {canUpdate && <th className="px-4 py-3 text-right font-medium">Actions</th>}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                {visibleItems.map((item) => (
                                    <ProductRow
                                        key={item.product_id}
                                        item={item}
                                        selected={selectedSet.has(item.product_id)}
                                        onToggleSelect={toggleSelectRow}
                                        onRunAction={(productId, action) => {
                                            void handleSingleAction(productId, action);
                                        }}
                                        isMutating={lifecycleMutation.isPending}
                                        activeActionKey={activeRowActionKey}
                                        canUpdate={canUpdate}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {data && (
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs">
                            <span className="text-[var(--muted-foreground)]">
                                Page {data.pagination.page} of{" "}
                                {Math.max(1, data.pagination.total_pages)} (
                                {data.pagination.total_items} total)
                            </span>

                            <div className="flex items-center gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={!data.pagination.has_previous || isFetching}
                                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                                >
                                    Previous
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={!data.pagination.has_next || isFetching}
                                    onClick={() => setPage((p) => p + 1)}
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
