"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/src/components/ui/button";
import type { SelectOption } from "@/src/feature/common/components";

import {
  useActiveProductCategoriesQuery,
  useCategoryProductFormSchemaQuery,
} from "../../hooks/useCategoryFormSchema";
import { useCreateProductMutation } from "../../hooks/useProducts";
import type { CreateProductRequest } from "../../types/product.types";
import { CatalogErrorState } from "../shared";
import {
  CategoryDiscoveryBar,
  flattenActiveCategoryTree,
} from "./CategoryDiscoveryBar";
import { ProductForm, type ProductFormSubmitPayload } from "./ProductForm";

type CreateProductViewProps = {
  categoryOptions?: readonly SelectOption[];
};

export function CreateProductView({
  categoryOptions = [],
}: CreateProductViewProps) {
  const router = useRouter();
  const createMutation = useCreateProductMutation();

  const activeCategoriesQuery = useActiveProductCategoriesQuery();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const schemaQuery = useCategoryProductFormSchemaQuery(selectedCategoryId);

  const effectiveCategoryOptions = useMemo<SelectOption[]>(() => {
    const treeItems = activeCategoriesQuery.data?.items ?? [];
    if (treeItems.length > 0) {
      return flattenActiveCategoryTree(treeItems);
    }
    return [...categoryOptions];
  }, [activeCategoriesQuery.data?.items, categoryOptions]);

  async function handleCreateSubmit(payload: ProductFormSubmitPayload) {
    try {
      await createMutation.mutateAsync(payload as CreateProductRequest);
      router.push("/dashboard/catalog/products");
      router.refresh();
    } catch (err) {
      console.error("[CreateProductView] create product error:", {
        err,
        status: (err as { status?: unknown })?.status,
        message: (err as { message?: unknown })?.message,
        payload: (err as { payload?: unknown })?.payload,
        data: (err as { data?: unknown })?.data,
        details: (err as { details?: unknown })?.details,
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-[var(--foreground)]">
            Create Product
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Select a category first to load its attribute schema, then complete
            product details, variants, and media.
          </p>
        </div>

        <Link href="/dashboard/catalog/products">
          <Button type="button" variant="outline" size="sm">
            <ArrowLeft className="mr-1.5 size-3.5" aria-hidden="true" />
            Back to Products
          </Button>
        </Link>
      </div>

      {activeCategoriesQuery.isError && (
        <CatalogErrorState
          variant="banner"
          error={activeCategoriesQuery.error}
          fallbackMessage="Failed to load active categories."
          onRetry={() => {
            void activeCategoriesQuery.refetch();
          }}
        />
      )}

      {schemaQuery.isError && (
        <CatalogErrorState
          variant="banner"
          error={schemaQuery.error}
          fallbackMessage="Failed to load category product form schema."
          onRetry={() => {
            void schemaQuery.refetch();
          }}
        />
      )}

      {createMutation.isError && (
        <CatalogErrorState
          variant="banner"
          error={createMutation.error}
          fallbackMessage="Failed to create product."
        />
      )}

      <CategoryDiscoveryBar
        categories={activeCategoriesQuery.data?.items ?? []}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={(nextCategoryId) => {
          setSelectedCategoryId(nextCategoryId);
        }}
        isLoadingCategories={activeCategoriesQuery.isLoading}
        isLoadingSchema={schemaQuery.isFetching}
        schemaAttributeCount={schemaQuery.data?.attributes.length}
      />

      {!selectedCategoryId ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/60 p-8 text-center">
          <p className="text-sm font-medium text-[var(--foreground)]">
            Choose a category to begin
          </p>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            Selecting an active category fetches its dynamic attribute schema
            and unlocks the product form.
          </p>
        </div>
      ) : (
        <ProductForm
          key={selectedCategoryId}
          mode="create"
          categoryId={selectedCategoryId}
          onCategoryIdChange={setSelectedCategoryId}
          categoryOptions={effectiveCategoryOptions}
          categorySchema={schemaQuery.data}
          isSchemaLoading={schemaQuery.isFetching}
          isSubmitting={createMutation.isPending}
          submitLabel="Create Product"
          onSubmit={handleCreateSubmit}
          onCancel={() => router.push("/dashboard/catalog/products")}
        />
      )}
    </div>
  );
}