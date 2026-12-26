"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { useAuth } from "@/src/providers/AuthProvider";
import { FormSelect, type SelectOption } from "@/src/feature/common/components";

import {
  useAttributesPageQuery,
  useDeleteAttributeMutation,
} from "../../hooks/useAttributes";
import type {
  AttributeDataType,
  ProductAttributeListItemResponse,
} from "../../types/attribute.types";
import {
  CatalogErrorState,
  CatalogLoadingState,
  CatalogSkeleton,
} from "../shared";

const DATA_TYPE_FILTER_OPTIONS: readonly SelectOption[] = [
  { label: "All Data Types", value: "" },
  { label: "Text", value: "text" },
  { label: "Number", value: "number" },
  { label: "Boolean", value: "boolean" },
  { label: "Date", value: "date" },
  { label: "Select", value: "select" },
  { label: "Multi Select", value: "multi_select" },
];

const PAGE_SIZE = 20;

export function AttributesListView() {
  const { user } = useAuth();
  const canCreate = user?.roles.includes("super_admin") || user?.permissions.includes("attributes:create") || false;
  const canUpdate = user?.roles.includes("super_admin") || user?.permissions.includes("attributes:update") || false;
  const canDelete = user?.roles.includes("super_admin") || user?.permissions.includes("attributes:delete") || false;
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [selectedDataType, setSelectedDataType] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const { data, isLoading, isFetching, error, refetch } =
    useAttributesPageQuery({
      search: appliedSearch || null,
      data_type: (selectedDataType as AttributeDataType) || null,
      page,
      page_size: PAGE_SIZE,
    });

  const deleteMutation = useDeleteAttributeMutation();

  const items: ProductAttributeListItemResponse[] = data?.items ?? [];
  const pagination = data?.pagination;

  function handleSearchSubmit(event: FormEvent) {
    event.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
  }

  function handleDataTypeChange(nextType: string) {
    setPage(1);
    setSelectedDataType(nextType);
  }

  async function handleDelete(attributeId: string, attributeName: string) {
    const confirmed = window.confirm(
      `Delete attribute "${attributeName}"? This action cannot be undone.`,
    );
    if (!confirmed) return;

    setDeletingId(attributeId);
    try {
      await deleteMutation.mutateAsync(attributeId);
    } catch {
      // Error is surfaced via deleteMutation.isError
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-[var(--foreground)]">
            Catalog Attributes
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Manage reusable product specification fields, data types, and option
            sets.
          </p>
        </div>

        {canCreate && <Link href="/dashboard/catalog/attributes/new">
          <Button type="button" size="sm">
            <Plus className="mr-1.5 size-4" aria-hidden="true" />
            New Attribute
          </Button>
        </Link>}
      </div>

      <form
        onSubmit={handleSearchSubmit}
        className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
      >
        <div className="relative min-w-[220px] flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search attributes by name or slug..."
            className="pl-8"
            aria-label="Search attributes"
          />
        </div>

        <div className="w-44">
          <FormSelect
            value={selectedDataType}
            onChange={handleDataTypeChange}
            options={DATA_TYPE_FILTER_OPTIONS}
            aria-label="Filter by data type"
          />
        </div>

        <Button type="submit" variant="outline" size="sm">
          Apply
        </Button>

        {(appliedSearch || selectedDataType) && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchInput("");
              setAppliedSearch("");
              setSelectedDataType("");
              setPage(1);
            }}
          >
            Reset
          </Button>
        )}
      </form>

      {deleteMutation.isError && (
        <CatalogErrorState
          variant="banner"
          error={deleteMutation.error}
          fallbackMessage="Failed to delete attribute."
        />
      )}

      {isLoading ? (
        <CatalogSkeleton variant="table" rows={6} />
      ) : error ? (
        <CatalogErrorState
          error={error}
          fallbackMessage="Failed to load attributes."
          onRetry={() => void refetch()}
          isRetrying={isFetching}
        />
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="text-xs text-[var(--muted-foreground)]">
            No catalog attributes match the current filters.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] text-[11px] font-medium text-[var(--muted-foreground)] uppercase">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Unit</th>
                  <th className="px-4 py-3">Custom Values</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {items.map((attr) => {
                  const isRowDeleting =
                    deleteMutation.isPending && deletingId === attr.attribute_id;

                  return (
                    <tr
                      key={attr.attribute_id}
                      className="transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="px-4 py-3 font-medium text-[var(--foreground)]">
                        <div>{attr.name}</div>
                        {attr.description && (
                          <div className="mt-0.5 line-clamp-1 text-[11px] text-[var(--muted-foreground)]">
                            {attr.description}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[var(--muted-foreground)]">
                        {attr.slug}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[var(--foreground)]">
                        {attr.data_type}
                      </td>
                      <td className="px-4 py-3 text-[var(--muted-foreground)]">
                        {attr.unit || "—"}
                      </td>
                      <td className="px-4 py-3 text-[var(--muted-foreground)]">
                        {attr.is_custom_allowed ? "Allowed" : "Restricted"}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {canUpdate && <Link
                            href={`/dashboard/catalog/attributes/${attr.attribute_id}/edit`}
                          >
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Edit ${attr.name}`}
                            >
                              <Pencil className="size-3.5" aria-hidden="true" />
                            </Button>
                          </Link>}

                          {canDelete && <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            disabled={isRowDeleting}
                            onClick={() =>
                              void handleDelete(attr.attribute_id, attr.name)
                            }
                            aria-label={`Delete ${attr.name}`}
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
                          </Button>}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {pagination && pagination.total_pages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-4 py-3 text-xs text-[var(--muted-foreground)]">
              <div className="flex items-center gap-3">
                <span>
                  Page {pagination.page} of {pagination.total_pages} (
                  {pagination.total_items} total)
                </span>
                {isFetching && !isLoading && (
                  <CatalogLoadingState variant="inline" message="Updating..." />
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!pagination.has_previous}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!pagination.has_next}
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
