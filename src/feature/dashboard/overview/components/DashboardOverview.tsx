"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers3, ClipboardList, Users } from "lucide-react";
import { buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { ApiError } from "@/src/lib/api/errors/api-error";
import { useLanguage } from "@/src/providers";

import type { DashboardFinancialParams } from "../types/dashboard-overview.types";
import { DashboardFilters, DashboardMetrics } from "./DashboardMetrics";
import { DashboardReports, type ReportName } from "./DashboardReports";
import { DashboardError } from "./DashboardReportUI";
import { useDashboardOverview } from "../hooks/useDashboardOverview";
import { ActionMedallion, DashboardCollectionCard } from "./DashboardCollectionCard";
import { DashboardActivityTable } from "./DashboardActivityTable";
import { DashboardCollectionSkeleton } from "./DashboardOverviewSkeleton";

export function DashboardOverview() {
  const { t } = useLanguage();
  const c = t.dashboardAtelier;
  const [filters, setFilters] = useState<DashboardFinancialParams>({ currency: "USD" });
  const [report, setReport] = useState<ReportName | null>(null);
  const { data, error, isPending, isFetching, refetch } = useDashboardOverview({
    ...filters, product_limit: 4, activity_limit: 10,
  });
  const from = data?.date_from ?? filters.date_from;
  const to = data?.date_to ?? filters.date_to;
  const status = error instanceof ApiError ? error.status : undefined;
  const showSections = isPending || (data && status !== 401 && status !== 403);
  const workspaces = [
    { title: c.catalog, description: c.catalogDescription, Icon: Layers3, href: "/dashboard/catalog" },
    { title: c.orders, description: c.ordersDescription, Icon: ClipboardList, href: "/dashboard/orders" },
    { title: c.customers, description: c.customersDescription, Icon: Users, href: "/dashboard/customers" },
  ];
  return (
    <section className="space-y-8 text-[#eee1c9] sm:space-y-10">
      <header className="relative flex flex-col justify-between gap-6 border-b border-[#d5b581]/25 pb-8 xl:flex-row xl:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#e0b97b]">{c.eyebrow}</p><h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.08] tracking-tight sm:text-[48px] lg:text-[52px]">{c.title}</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-[#c6bcad]">{c.description}</p></div>
        <Link href="/dashboard/catalog/products" className={cn(buttonVariants({variant:"outline"}),"group h-auto shrink-0 gap-6 self-start rounded-full border-[#c5a36b]/70 bg-[linear-gradient(145deg,#652a36,#301922)] py-2 pl-6 pr-2 text-sm text-[#f7e5c8] shadow-[0_4px_0_#261619,inset_0_1px_0_#f3d69955,0_6px_20px_#00000040] hover:bg-[#582731] hover:text-[#fff0d3]")}>{c.manageProducts}<ActionMedallion/></Link>
      </header>
      <div className="grid gap-4 xl:grid-cols-3">
        {workspaces.map(({ title, description, Icon, href }) => <Link key={href} href={href} className="group relative flex items-start gap-4 rounded-[20px] border border-[#bba27d]/35 bg-gradient-to-br from-[#ffffff10] to-[#ffffff02] p-5 shadow-[inset_0_1px_0_#fff2cb12,0_5px_12px_#00000020] backdrop-blur-md outline-none transition-[background-color,border-color] hover:border-[#ddbc84]/70 hover:bg-[#d1ae75]/10 focus-visible:ring-2 focus-visible:ring-[#e8c48b]"><Icon className="mt-0.5 size-11 shrink-0 rounded-[14px] border border-[#bca06e]/40 bg-gradient-to-br from-[#e4be7b]/15 to-transparent p-2.5 text-[#e4c38d] shadow-[0_3px_0_#13100d40,inset_0_1px_0_#fff2cc22]" strokeWidth={1.3} aria-hidden="true"/><div className="min-w-0 flex-1 border-l border-[#b69a70]/30 pl-4"><h2 className="font-serif text-lg leading-6">{title}</h2><p className="mt-1 text-xs leading-6 text-[#c0b5a4]">{description}</p><span className="mt-3 inline-flex items-center gap-2 text-[11px] text-[#e0bd83]">{c.open}<span className="ml-1 flex size-6 items-center justify-center rounded-full border border-[#d7b77e]/40 bg-[#e0bc7b]/10"><ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true"/></span></span></div></Link>)}
      </div>
      <DashboardFilters
        key={`${from}-${to}-${filters.currency}`}
        value={{ date_from: from, date_to: to, currency: filters.currency }}
        onApply={setFilters}
      />
      {error && <DashboardError error={error} refetch={refetch} isFetching={isFetching} />}
      {showSections && data && (
        <>
          <DashboardMetrics data={data} />
          <DashboardReports data={data} currency={filters.currency ?? "USD"} selected={report} onSelect={setReport} />
        </>
      )}
      {showSections && (
        <>
          <section aria-labelledby="atelier-collection-title" aria-busy={isPending}>
            <div className="mb-5">
              <div className="flex items-center gap-6">
                <h2 id="atelier-collection-title" className="shrink-0 font-serif text-3xl sm:text-4xl">{c.collection}</h2>
                <div aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#c9a873]/70 to-transparent" />
              </div>
              <p className="mt-2 text-sm text-[#c6bcad]">{c.collectionDescription}</p>
            </div>
            {isPending || data?.products.length ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {isPending ? <DashboardCollectionSkeleton /> : data?.products.map((item, index) => (
                  <DashboardCollectionCard
                    key={`${item.id}:${item.src}`}
                    item={item}
                    caption={c.reference}
                    manage={c.manage}
                    active={index === 0}
                  />
                ))}
              </div>
            ) : (
              <p className="rounded-[22px] border border-[#bba27d]/40 bg-white/[0.035] p-8 text-center text-sm text-[#bfb29f]">
                {c.emptyProducts}
              </p>
            )}
          </section>
          <DashboardActivityTable rows={data?.activity ?? []} loading={isPending} />
        </>
      )}
    </section>
  );
}
