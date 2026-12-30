"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
  useAttributeDetailQuery,
  useUpdateAttributeMutation,
} from "../../hooks/useAttributes";
import type { UpdateProductAttributeRequest } from "../../types/attribute.types";
import { CatalogErrorState, CatalogSkeleton } from "../shared";
import {
  AttributeForm,
  type AttributeFormSubmitPayload,
} from "./AttributeForm";

type EditAttributeViewProps = {
  attributeId: string;
};

export function EditAttributeView({ attributeId }: EditAttributeViewProps) {
  const router = useRouter();
  const {
    data: attribute,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useAttributeDetailQuery(attributeId);
  const updateMutation = useUpdateAttributeMutation(attributeId);

  async function handleUpdate(payload: AttributeFormSubmitPayload) {
    try {
      await updateMutation.mutateAsync(payload as UpdateProductAttributeRequest);
      router.push("/dashboard/catalog/attributes");
    } catch {
      // Error is surfaced via updateMutation.isError
    }
  }

  if (isLoading) {
    return <CatalogSkeleton variant="form" rows={4} />;
  }

  if (error || !attribute) {
    return (
      <CatalogErrorState
        error={error}
        fallbackMessage="Unable to load attribute details."
        onRetry={() => void refetch()}
        isRetrying={isFetching}
        onBack={() => router.push("/dashboard/catalog/attributes")}
        backLabel="Back"
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => router.push("/dashboard/catalog/attributes")}
          aria-label="Back to attributes"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Button>

        <div>
          <h1 className="text-lg font-semibold text-[var(--foreground)]">
            Edit Attribute
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Update configuration and options for {attribute.name}.
          </p>
        </div>
      </div>

      {updateMutation.isError && (
        <CatalogErrorState
          variant="banner"
          error={updateMutation.error}
          fallbackMessage="Failed to update attribute."
        />
      )}

      <AttributeForm
        key={attribute.attribute_id}
        mode="edit"
        initialData={attribute}
        isSubmitting={updateMutation.isPending}
        submitLabel="Save Changes"
        onSubmit={handleUpdate}
        onCancel={() => router.push("/dashboard/catalog/attributes")}
      />
    </div>
  );
}