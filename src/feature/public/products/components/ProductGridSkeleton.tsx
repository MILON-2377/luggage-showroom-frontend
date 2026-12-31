"use client";
import { useLanguage } from "@/src/providers";
import { productGridLayout } from "./ProductGrid";
export default function ProductGridSkeleton() {
  const { t } = useLanguage();
  return (
    <div
      role="status"
      aria-label={t.productPage.loading}
      aria-busy="true"
      className={productGridLayout}
    >
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="relative overflow-hidden rounded-t-full border border-border bg-white"
        >
          <div className="aspect-[15/19] bg-[#fbfaf7]" />
          <div className="flex min-h-[165px] flex-col gap-2 px-4 py-3">
            <span className="h-3 w-[46%] rounded bg-[#f4f1e9]" />
            <span className="h-7 w-3/4 rounded bg-[#f4f1e9]" />
            <span className="mt-auto h-10 rounded bg-[#f4f1e9]" />
          </div>
          <div className="pointer-events-none absolute inset-0 [transform:translateX(100%)] bg-[linear-gradient(110deg,transparent_24%,#e4d8bf38_42%,#ffffffcf_52%,transparent_74%)] motion-safe:animate-in motion-safe:slide-in-from-left-full motion-safe:duration-[1700ms] motion-safe:ease-in-out motion-safe:repeat-infinite motion-reduce:hidden" />
        </div>
      ))}
    </div>
  );
}
