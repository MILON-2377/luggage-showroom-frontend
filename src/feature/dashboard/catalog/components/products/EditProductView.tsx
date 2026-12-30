"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import type { SelectOption } from "@/src/feature/common/components";
import { getFriendlyApiErrorMessage } from "@/src/lib/api/errors/api-error";

import {
    useProductDetailQuery,
    useUpdateProductMutation,
} from "../../hooks/useProducts";
import type { UpdateProductRequest } from "../../types/product.types";
import { useActiveProductCategoriesQuery, useCategoryProductFormSchemaQuery } from "../../hooks/useCategoryFormSchema";
import { CatalogErrorState, CatalogSkeleton } from "../shared";
import { ProductForm, type ProductFormSubmitPayload } from "./ProductForm";
import { flattenActiveCategoryTree } from "./CategoryDiscoveryBar";

type EditProductViewProps = {
    productId: string;
    categoryOptions?: readonly SelectOption[];
};

export function EditProductView({
    productId,
    categoryOptions = [],
}: EditProductViewProps) {
    const router = useRouter();
    const detailQuery = useProductDetailQuery(productId);
    const updateMutation = useUpdateProductMutation(productId);
    const categoriesQuery = useActiveProductCategoriesQuery();
    const [selectedCategoryId, setSelectedCategoryId] = useState("");
    const effectiveCategoryId = selectedCategoryId || detailQuery.data?.category.category_id || "";
    const schemaQuery = useCategoryProductFormSchemaQuery(effectiveCategoryId);
    const effectiveCategoryOptions = useMemo(() => {
        const options = flattenActiveCategoryTree(categoriesQuery.data?.items ?? []);
        const current = detailQuery.data?.category;
        if (current && !options.some((option) => option.value === current.category_id)) {
            options.unshift({ label: current.name, value: current.category_id });
        }
        return options.length ? options : [...categoryOptions];
    }, [categoriesQuery.data?.items, detailQuery.data?.category, categoryOptions]);

    async function handleUpdateSubmit(payload: ProductFormSubmitPayload) {
        try {
            await updateMutation.mutateAsync(payload as UpdateProductRequest);
            router.push("/dashboard/catalog/products");
            router.refresh();
        } catch {
            // Caught so ApiError does not trigger an unhandledRejection;
            // updateMutation.error is rendered in the banner below.
        }
    }

    const friendlyUpdateError = updateMutation.isError
        ? getFriendlyApiErrorMessage(
              updateMutation.error,
              "Failed to update product.",
          )
        : null;

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-lg font-semibold text-[var(--foreground)]">
                        Edit Product
                    </h1>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Update product specifications, attribute values, variants, and media.
                    </p>
                </div>

                <Link href="/dashboard/catalog/products">
                    <Button type="button" variant="outline" size="sm">
                        <ArrowLeft className="mr-1.5 size-3.5" aria-hidden="true" />
                        Back to Products
                    </Button>
                </Link>
            </div>

            {friendlyUpdateError && (
                <CatalogErrorState
                    variant="banner"
                    error={new Error(friendlyUpdateError)}
                    fallbackMessage={friendlyUpdateError}
                />
            )}

            {detailQuery.isLoading ? (
                <CatalogSkeleton variant="form" rows={6} />
            ) : detailQuery.isError ? (
                <CatalogErrorState
                    error={detailQuery.error}
                    fallbackMessage="Unable to load product details."
                    onRetry={() => {
                        void detailQuery.refetch();
                    }}
                />
            ) : !detailQuery.data ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                        Product not found
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        The requested product record does not exist or may have been removed.
                    </p>
                </div>
            ) : (
                <ProductForm
                    mode="edit"
                    initialData={detailQuery.data}
                    categoryId={effectiveCategoryId}
                    onCategoryIdChange={setSelectedCategoryId}
                    categoryOptions={effectiveCategoryOptions}
                    categorySchema={schemaQuery.data}
                    isSchemaLoading={schemaQuery.isFetching}
                    isSubmitting={updateMutation.isPending}
                    submitLabel="Save Changes"
                    onSubmit={handleUpdateSubmit}
                    onCancel={() => router.push("/dashboard/catalog/products")}
                />
            )}
        </div>
    );
}
