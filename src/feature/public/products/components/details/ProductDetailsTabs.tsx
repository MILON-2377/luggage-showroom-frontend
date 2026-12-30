"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Images, Layers3, ListChecks } from "lucide-react";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";
import { useLanguage } from "@/src/providers";

import type { PublicProductDetail } from "../../types/product.types";

function MediaMotion({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const release = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(release.current), []);

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    card.style.setProperty("--tilt-x", (0.5 - y) * 8 + "deg");
    card.style.setProperty("--tilt-y", (x - 0.5) * 10 + "deg");
    card.style.setProperty("--light-x", x * 100 + "%");
    card.style.setProperty("--light-y", y * 100 + "%");
  }

  function activate(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    window.clearTimeout(release.current);
    followPointer(event);
    setActive(true);
  }

  function reset() {
    window.clearTimeout(release.current);
    setActive(false);
  }

  return (
    <div
      className="group/media aspect-[4/5] min-w-0"
      data-active={active || undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") activate(event);
      }}
      onPointerDown={activate}
      onPointerMove={followPointer}
      onPointerUp={(event) => {
        // Keep quick taps visible briefly without capturing scrolling gestures.
        if (event.isPrimary && event.pointerType !== "mouse") {
          release.current = window.setTimeout(reset, 750);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") reset();
      }}
      onPointerCancel={reset}
    >
      {children}
    </div>
  );
}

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
                <div className="grid gap-x-6 gap-y-9 pb-3 sm:grid-cols-2 lg:grid-cols-3">
                  {sortedMedia.map((item) => (
                    <MediaMotion key={item.id}>
                      <figure
                        className="relative h-full overflow-hidden rounded-t-[25%_20%] rounded-b-2xl border border-accent/20 bg-gradient-to-br from-accent/10 via-surface to-surface-muted shadow-[12px_18px_0_-8px_rgba(165,139,101,.12),0_30px_60px_-40px_rgba(0,0,0,.3)] group-data-[active]/media:border-[#bf904c] group-data-[active]/media:shadow-[0_22px_34px_-14px_#65231245,0_0_0_3px_#d9b67026] motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-500 motion-safe:ease-out motion-safe:group-data-[active]/media:transform-[perspective(1000px)_translateY(-7px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] motion-safe:group-data-[active]/media:duration-200"
                      >
                        <div className="absolute inset-0 rounded-[inherit] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-data-[active]/media:-translate-y-1 motion-safe:group-data-[active]/media:scale-[1.055]">
                          <img
                            src={item.url}
                            alt={`${product.name} - ${item.media_role}`}
                            loading="lazy"
                            decoding="async"
                            className="block h-full w-full rounded-[inherit] object-contain p-[5%] drop-shadow-[7px_14px_11px_rgba(0,0,0,.15)]"
                          />
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 shadow-[inset_0_0_0_4px_#ffedc580,inset_0_0_0_5px_#c79a5270] group-data-[active]/media:opacity-100 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:bg-[radial-gradient(circle_at_var(--light-x,50%)_var(--light-y,0%),#f7cf773d,transparent_45%)]"
                        />
                        <figcaption className="absolute inset-x-[5%] bottom-[3%] flex items-center justify-between gap-3 text-[9px] uppercase tracking-widest text-secondary group-data-[active]/media:text-[#77152b] motion-safe:transition-colors">
                          <span className="truncate">{item.media_role}</span>
                          <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-surface text-[10px] tracking-normal text-foreground tabular-nums group-data-[active]/media:border-[#c89f59] group-data-[active]/media:bg-[#741329] group-data-[active]/media:text-[#ffedc1] motion-safe:transition-colors motion-safe:duration-300">#{item.display_order + 1}</span>
                        </figcaption>
                      </figure>
                    </MediaMotion>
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