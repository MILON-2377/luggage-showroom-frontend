"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useCreateAttributeMutation } from "../../hooks/useAttributes";
import type { CreateProductAttributeRequest } from "../../types/attribute.types";
import { CatalogErrorState } from "../shared";
import {
  AttributeForm,
  type AttributeFormSubmitPayload,
} from "./AttributeForm";

export function CreateAttributeView() {
  const router = useRouter();
  const createMutation = useCreateAttributeMutation();

  async function handleCreate(payload: AttributeFormSubmitPayload) {
    try {
      await createMutation.mutateAsync(payload as CreateProductAttributeRequest);
      router.push("/dashboard/catalog/attributes");
    } catch {
      // Error is surfaced via createMutation.isError
    }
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
            Create Attribute
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Define a new product specification attribute and optional preset
            values.
          </p>
        </div>
      </div>

      {createMutation.isError && (
        <CatalogErrorState
          variant="banner"
          error={createMutation.error}
          fallbackMessage="Failed to create attribute."
        />
      )}

      <AttributeForm
        mode="create"
        isSubmitting={createMutation.isPending}
        submitLabel="Create Attribute"
        onSubmit={handleCreate}
        onCancel={() => router.push("/dashboard/catalog/attributes")}
      />
    </div>
  );
}