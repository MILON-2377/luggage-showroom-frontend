"use client";

export default function QuotationLoadingState() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="animate-pulse space-y-4 border-b border-border pb-6">
        <div className="flex items-center justify-between">
          <div className="h-6 w-36 rounded-full bg-surface" />
          <div className="h-8 w-28 rounded-xl bg-surface" />
        </div>
        <div className="h-10 w-64 rounded-xl bg-surface" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-80 animate-pulse rounded-3xl border border-border bg-surface lg:col-span-2" />
        <div className="space-y-6">
          <div className="h-56 animate-pulse rounded-3xl border border-border bg-surface" />
          <div className="h-44 animate-pulse rounded-3xl border border-border bg-surface" />
        </div>
      </div>
    </div>
  );
}