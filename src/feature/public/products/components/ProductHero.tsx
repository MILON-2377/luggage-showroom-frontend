"use client";
import { ArrowDown, Layers3 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";
import ProductPencilShowcase from "./ProductPencilShowcase";
export default function ProductHero() {
  const { t } = useLanguage();
  const c = t.productPage;
  return (
    <section className="relative isolate overflow-hidden px-4 pb-14 pt-16 sm:px-6 lg:px-8 lg:pt-24">
      <div
        aria-hidden="true"
        className="absolute -right-32 top-0 -z-10 size-[500px] rounded-full bg-accent/10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl border-t border-border pt-7">
        <p className="flex items-center gap-3 text-[10px] uppercase tracking-[.25em] text-secondary">
          <Layers3 className="size-4 text-accent" aria-hidden="true" />
          {c.eyebrow}
        </p>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {c.title}
              <span className="block italic text-accent">{c.highlight}</span>
            </h1>
            <p className="mt-7 max-w-lg text-sm leading-8 text-secondary">
              {c.description}
            </p>
            <Button
              variant="outline"
              onClick={() =>
                document
                  .getElementById("product-collection")
                  ?.scrollIntoView({
                    behavior: matchMedia("(prefers-reduced-motion:reduce)")
                      .matches
                      ? "instant"
                      : "smooth",
                  })
              }
              className="mt-7 gap-6 rounded-full"
            >
              {c.browse}
              <ArrowDown className="size-4 text-accent" aria-hidden="true" />
            </Button>
          </div>
          <ProductPencilShowcase />
        </div>
      </div>
    </section>
  );
}

