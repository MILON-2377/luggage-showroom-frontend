"use client";

import { Images, Layers3, ListChecks } from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";
import { useLanguage } from "@/src/providers";

import type { PublicProductDetail } from "../../types/product.types";

interface ProductDetailsTabsProps {
  product: PublicProductDetail;
}

export default function ProductDetailsTabs({
  product,
}: ProductDetailsTabsProps) {
  const { t, locale } = useLanguage();
  const c = t.productDetails;
  const isZh = locale === "zh";

  const sortedAttributes = [...product.attribute_values].sort(
    (a, b) => a.display_order - b.display_order,
  );
  const sortedVariants = [...product.variants].sort(
    (a, b) => a.display_order - b.display_order,
  );
  const sortedMedia = [...product.media].sort(
    (a, b) => a.display_order - b.display_order,
  );

  return (
    <section className="mt-20 border-t border-border pt-10">
      <p className="text-[10px] uppercase tracking-[.22em] text-accent">
        {c.detailsEyebrow}
      </p>
      <h2 className="mt-4 font-serif text-3xl sm:text-4xl">{c.detailsTitle}</h2>
      <p className="mt-4 max-w-2xl text-sm leading-8 text-secondary">
        {c.detailsDescription}
      </p>

      <div className="mt-8 rounded-[24px] border border-accent/20 bg-surface p-3 shadow-[0_25px_65px_-45px_rgba(0,0,0,.3)] sm:p-6">
        <Tabs defaultValue="specs">
          <div className="overflow-x-auto">
            <TabsList
              aria-label={c.detailsTitle}
              className="h-auto min-w-max rounded-xl border border-border bg-background p-1.5"
            >
              <TabsTrigger
                value="specs"
                className="h-11 gap-2 rounded-lg text-xs data-[selected]:text-accent"
              >
                <ListChecks className="size-4" aria-hidden="true" />
                {c.specsTab}
              </TabsTrigger>
              <TabsTrigger
                value="variants"
                className="h-11 gap-2 rounded-lg text-xs data-[selected]:text-accent"
              >
                <Layers3 className="size-4" aria-hidden="true" />
                {isZh ? "规格型号" : "Variants"} ({sortedVariants.length})
              </TabsTrigger>
              <TabsTrigger
                value="media"
                className="h-11 gap-2 rounded-lg text-xs data-[selected]:text-accent"
              >
                <Images className="size-4" aria-hidden="true" />
                {c.mediaTab} ({sortedMedia.length})
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="p-3 pt-5 sm:p-5">
            <TabsContent value="specs" className="space-y-4">
              <dl className="divide-y divide-border rounded-xl border border-border bg-background/60">
                <div className="flex flex-wrap justify-between gap-2 px-4 py-3 text-xs">
                  <dt className="text-secondary">
                    {isZh ? "产品编号" : "Product Code"}
                  </dt>
                  <dd className="font-mono text-primary">
                    {product.product_code}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 px-4 py-3 text-xs">
                  <dt className="text-secondary">
                    {isZh ? "所属分类" : "Category"}
                  </dt>
                  <dd className="text-primary">{product.category.name}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2 px-4 py-3 text-xs">
                  <dt className="text-secondary">
                    {isZh ? "最小起订量" : "Minimum Order Quantity"}
                  </dt>
                  <dd className="font-mono text-primary">
                    {product.minimum_order_quantity.toLocaleString()}
                  </dd>
                </div>

                {sortedAttributes.map((attr) => {
                  const label = attr.is_custom
                    ? attr.custom_attribute_name ||
                      attr.attribute_name ||
                      "Specification"
                    : attr.attribute_name ||
                      attr.custom_attribute_name ||
                      "Specification";

                  const unit = attr.is_custom
                    ? attr.custom_attribute_unit
                    : attr.attribute_unit;

                  const optionLabels =
                    attr.selected_options.length > 0
                      ? attr.selected_options.map((o) => o.label).join(", ")
                      : attr.option?.label;

                  const displayVal = optionLabels || attr.value;

                  return (
                    <div
                      key={attr.id}
                      className="flex flex-wrap justify-between gap-2 px-4 py-3 text-xs"
                    >
                      <dt className="text-secondary">{label}</dt>
                      <dd className="font-medium text-primary">
                        {displayVal}
                        {unit ? ` ${unit}` : ""}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </TabsContent>

            <TabsContent value="variants">
              {sortedVariants.length === 0 ? (
                <p className="py-6 text-center text-xs text-secondary">
                  {isZh
                    ? "该产品暂无额外规格型号，可直接询盘定制。"
                    : "No separate variants listed; contact our team for custom specifications."}
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {sortedVariants.map((variant) => (
                    <div
                      key={variant.id}
                      className="rounded-xl border border-border bg-background/60 p-4 text-xs"
                    >
                      <div className="font-medium text-primary">
                        {variant.name}
                      </div>
                      <div className="mt-1 text-secondary">
                        {variant.variant_type}: {variant.variant_value}
                      </div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-secondary">{variant.sku}</span>
                        <span className="text-accent">
                          +{variant.currency || product.currency || "USD"}{" "}
                          {Number(variant.additional_price).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="media">
              {sortedMedia.length === 0 ? (
                <p className="py-6 text-center text-xs text-secondary">
                  {isZh ? "暂无更多展示图片。" : "No additional media assets."}
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {sortedMedia.map((item) => (
                    <figure
                      key={item.id}
                      className="overflow-hidden rounded-xl border border-border bg-background/60"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-surface-muted">
                        <img
                          src={item.url}
                          alt={`${product.name} - ${item.media_role}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="flex items-center justify-between px-3.5 py-2 text-[10px] uppercase tracking-[0.15em] text-secondary">
                        <span>{item.media_role}</span>
                        <span>#{item.display_order + 1}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}