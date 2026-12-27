import { useLanguage } from "@/src/providers";
import type { Currency, DashboardOverviewResponse, ProductSort } from "../types/dashboard-overview.types";
import { FinancialReport, PerformanceReport, PipelineReport, ProductReport } from "./DashboardAnalytics";
import { AttentionReport, BusinessActivityReport, RecentReport } from "./DashboardFeeds";

export type ReportName = "performance" | "attention" | "pipeline" | "recent" | "financial" | "productPerformance" | "businessActivity";

export function DashboardReports({ data, currency, selected, onSelect }: {
  data: DashboardOverviewResponse;
  currency: Currency;
  selected: ReportName | null;
  onSelect: (name: ReportName | null) => void;
}) {
  const c = useLanguage().t.dashboardAtelier.report;
  const period = { date_from: data.date_from, date_to: data.date_to };
  const params = { ...period, currency };
  // The overview omits values for unreadable resources. Zero counts are still readable.
  const { new_inquiries, quotations_created, unique_visitors, net_payments } = data.metrics;
  const sorts: ProductSort[] = [];
  if (new_inquiries) sorts.push("inquiries");
  if (quotations_created) sorts.push("quotations", "accepted_quotations");
  if (unique_visitors) sorts.push("page_views", "unique_visitors");

  const reports: ReportName[] = [];
  if (sorts.length || net_payments) reports.push("performance");
  if (new_inquiries && quotations_created && net_payments) reports.push("pipeline");
  if (net_payments) reports.push("financial");
  if (data.catalog && sorts.length) reports.push("productPerformance");
  if (new_inquiries || quotations_created) reports.push("recent");
  reports.push("attention", "businessActivity");

  const active = selected && reports.includes(selected) ? selected : null;
  const live = active === "recent" || active === "attention" || active === "businessActivity";
  return (
    <section aria-labelledby="reports-title" className="space-y-4">
      <h2 id="reports-title" className="font-serif text-2xl sm:text-3xl">{c.reports}</h2>
      <div className="flex flex-wrap gap-2">
        {reports.map(name => (
          <button
            key={name}
            aria-expanded={active === name}
            onClick={() => onSelect(active === name ? null : name)}
            className="rounded-full border border-[#bba27d]/40 px-4 py-2 text-sm text-[#e0bd83] transition-colors hover:bg-[#d1ae75]/10 aria-expanded:bg-[#e0bd83] aria-expanded:text-[#301922]"
          >
            {c[name]}
          </button>
        ))}
      </div>
      {active && (
        <div className="min-w-0 space-y-4 rounded-[22px] border border-[#bba27d]/40 bg-white/[0.035] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-2xl">{c[active]}</h3>
            <span className="text-xs text-[#c6bcad]">{live ? c.live : `${period.date_from} – ${period.date_to} UTC`}</span>
          </div>
          {active === "performance" && <PerformanceReport params={params} />}
          {active === "pipeline" && <PipelineReport period={period} />}
          {active === "financial" && <FinancialReport params={params} />}
          {active === "productPerformance" && <ProductReport period={period} sorts={sorts} />}
          {active === "recent" && <RecentReport />}
          {active === "attention" && <AttentionReport />}
          {active === "businessActivity" && <BusinessActivityReport />}
        </div>
      )}
    </section>
  );
}
