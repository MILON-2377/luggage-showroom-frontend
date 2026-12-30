"use client";

import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { FormSelect, type SelectOption } from "@/src/feature/common/components";

type ProductCoreSectionProps = {
  mode: "create" | "edit";
  categoryId: string;
  categoryName?: string;
  onCategoryIdChange: (value: string) => void;
  categoryOptions?: readonly SelectOption[];
  productCode: string;
  onProductCodeChange: (value: string) => void;
  name: string;
  onNameChange: (value: string) => void;
  minimumOrderQuantity: string;
  onMinimumOrderQuantityChange: (value: string) => void;
  startingPrice: string;
  onStartingPriceChange: (value: string) => void;
  currency: string;
  onCurrencyChange: (value: string) => void;
  displayOrder: string;
  onDisplayOrderChange: (value: string) => void;
  isFeatured: boolean;
  onIsFeaturedChange: (checked: boolean) => void;
  shortDescription: string;
  onShortDescriptionChange: (value: string) => void;
  description: string;
  onDescriptionChange: (value: string) => void;
};

export function ProductCoreSection({
  mode,
  categoryId,
  categoryName,
  onCategoryIdChange,
  categoryOptions = [],
  productCode,
  onProductCodeChange,
  name,
  onNameChange,
  minimumOrderQuantity,
  onMinimumOrderQuantityChange,
  startingPrice,
  onStartingPriceChange,
  currency,
  onCurrencyChange,
  displayOrder,
  onDisplayOrderChange,
  isFeatured,
  onIsFeaturedChange,
  shortDescription,
  onShortDescriptionChange,
  description,
  onDescriptionChange,
}: ProductCoreSectionProps) {
  return (
    <section
      id="product-section-core"
      className="scroll-mt-24 space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <div>
        <h2 className="text-sm font-semibold text-[var(--foreground)]">
          Core Product Details
        </h2>
        <p className="text-xs text-[var(--muted-foreground)]">
          Identify the product, category assignment, pricing baseline, and order
          thresholds.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {mode === "create" ? (
          <div className="space-y-1.5">
            <Label htmlFor="product-category-summary">Selected Category</Label>
            <Input
              id="product-category-summary"
              value={categoryName || categoryId || "None selected"}
              readOnly
              disabled
            />
          </div>
        ) : (
          categoryOptions.length > 0 && (
            <div className="space-y-1.5">
              <Label htmlFor="product-category">Category</Label>
              <FormSelect
                value={categoryId}
                onChange={onCategoryIdChange}
                options={categoryOptions}
                aria-label="Category"
              />
            </div>
          )
        )}

        <div className="space-y-1.5">
          <Label htmlFor="product-code">Product Code</Label>
          <Input
            id="product-code"
            maxLength={100}
            value={productCode}
            onChange={(e) => onProductCodeChange(e.target.value)}
            placeholder="e.g. LUG-SPN-24"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="product-name">Product Name</Label>
          <Input
            id="product-name"
            maxLength={150}
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="e.g. Voyager Polycarbonate Spinner 24"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="product-moq">Minimum Order Quantity</Label>
          <Input
            id="product-moq"
            type="number"
            min={1}
            value={minimumOrderQuantity}
            onChange={(e) => onMinimumOrderQuantityChange(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="product-starting-price">Starting Price</Label>
          <Input
            id="product-starting-price"
            type="number"
            step="0.01"
            min="0"
            value={startingPrice}
            onChange={(e) => onStartingPriceChange(e.target.value)}
            placeholder="e.g. 125.00"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="product-currency">Currency (ISO-4217)</Label>
          <Input
            id="product-currency"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value.toUpperCase())}
            maxLength={3}
            placeholder="USD"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="product-display-order">Display Order</Label>
          <Input
            id="product-display-order"
            type="number"
            min={0}
            value={displayOrder}
            onChange={(e) => onDisplayOrderChange(e.target.value)}
          />
        </div>

        <div className="flex items-end pb-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--foreground)]">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => onIsFeaturedChange(e.target.checked)}
              className="size-4 accent-[#e2c387]"
            />
            <span>Featured in catalog showroom</span>
          </label>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="product-short-desc">Short Description</Label>
        <Input
          id="product-short-desc"
          value={shortDescription}
          onChange={(e) => onShortDescriptionChange(e.target.value)}
          placeholder="Concise summary for product listings (max 500 chars)"
          maxLength={500}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="product-description">Full Description</Label>
        <Textarea
          id="product-description"
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Detailed specifications, materials, and wholesale notes..."
          rows={4}
        />
      </div>
    </section>
  );
}
