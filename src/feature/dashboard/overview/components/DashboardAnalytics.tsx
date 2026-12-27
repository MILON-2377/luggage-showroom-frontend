import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/src/providers";
import {
  useDashboardFinancial, useDashboardPerformance, useDashboardPipeline, useDashboardProductPerformance,
} from "../hooks/useDashboardReports";
import type {
  DashboardFinancialParams, DashboardPeriod, Interval, ProductSort,
} from "../types/dashboard-overview.types";
import { controlClass } from "./DashboardMetrics";
import { ReportResult, ReportTable, ReportTotals } from "./DashboardReportUI";

export function PerformanceReport({ params }: { params: DashboardFinancialParams }) {
  const { t, locale } = useLanguage();
  const c = t.dashboardAtelier.report;
  const [interval, setInterval] = useState<Interval>("day");
  const query = useDashboardPerformance({ ...params, interval });
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  return (
    <>
      <label className="flex items-center gap-3 text-sm">{c.interval}
        <select className={controlClass} value={interval} onChange={e => setInterval(e.target.value as Interval)}>
          {(["day", "week", "month"] as const).map(i => <option key={i} value={i}>{c[i]}</option>)}
        </select>
      </label>
      <ReportResult query={query}>{({ items, currency }) => {
        const fields = (["visitors", "inquiries", "quotations_created", "quotations_accepted", "payments_collected"] as const)
          .filter(key => items.some(point => point[key] !== null));
        const money = new Intl.NumberFormat(locale, { style: "currency", currency });
        return <ReportTable
          headings={[c.date, ...fields.map(key => c[key])]}
          rows={items.map(point => ({
            id: point.date,
            cells: [date.format(new Date(point.date)), ...fields.map(key => {
              const value = point[key];
              if (value === null) return null;
              return key === "payments_collected" ? money.format(Number(value)) : Number(value).toLocaleString(locale);
            })],
          }))}
        />;
      }}</ReportResult>
    </>
  );
}

export function PipelineReport({ period }: { period: DashboardPeriod }) {
  const { t, locale } = useLanguage();
  const c = t.dashboardAtelier.report;
  const query = useDashboardPipeline(period);
  const percent = (value: number | null) => value == null ? "—" :
    (value / 100).toLocaleString(locale, { style: "percent", maximumFractionDigits: 2 });
  return (
    <ReportResult query={query}>{data => (
      <>
        <p className="text-sm">{c.overall} <strong className="text-[#e0bd83]">{percent(data.overall_conversion_percent)}</strong></p>
        <ReportTable headings={[c.stage, c.count, c.conversion]} rows={data.stages.map((stage, index) => ({
          id: stage.stage,
          cells: [c[stage.stage], stage.count.toLocaleString(locale), index ? percent(stage.conversion_percent) : null],
        }))} />
      </>
    )}</ReportResult>
  );
}

export function FinancialReport({ params }: { params: DashboardFinancialParams }) {
  const { t, locale } = useLanguage();
  const c = t.dashboardAtelier.report;
  const query = useDashboardFinancial(params);
  return (
    <ReportResult query={query}>{data => {
      const money = new Intl.NumberFormat(locale, { style: "currency", currency: data.currency, currencyDisplay: "code" });
      return (
        <>
          <ReportTotals values={([ "payments_collected", "refunded_amount", "net_payments" ] as const)
            .map(key => [c[key], money.format(Number(data[key]))])} />
          <h4 className="font-serif text-xl">{c.balances}</h4>
          <ReportTotals values={[
            [c.outstanding_amount, money.format(Number(data.outstanding_amount))],
            [c.overdue_amount, money.format(Number(data.overdue_amount))],
            [c.pending_requests, data.pending_requests],
            [c.paid_requests, data.paid_requests],
            [c.failed_requests, data.failed_requests],
            [c.requires_review, data.requires_review],
          ]} />
        </>
      );
    }}</ReportResult>
  );
}

const productField = {
  inquiries: "inquiry_count",
  quotations: "quotation_count",
  accepted_quotations: "accepted_quotation_count",
  page_views: "page_views",
  unique_visitors: "unique_visitors",
} as const;

export function ProductReport({ period, sorts }: { period: DashboardPeriod; sorts: ProductSort[] }) {
  const { t, locale } = useLanguage();
  const c = t.dashboardAtelier.report;
  const [selected, setSelected] = useState<ProductSort>(sorts[0]);
  const sort = sorts.includes(selected) ? selected : sorts[0];
  const query = useDashboardProductPerformance({ ...period, sort_by: sort, limit: 5 });
  return (
    <>
      <label className="flex items-center gap-3 text-sm">{c.sort}
        <select className={controlClass} value={sort} onChange={e => setSelected(e.target.value as ProductSort)}>
          {sorts.map(key => <option key={key} value={key}>{c[key]}</option>)}
        </select>
      </label>
      <ReportResult query={query}>{data => (
        <ReportTable headings={[c.product, ...sorts.map(key => c[key])]} rows={data.items.map(item => ({
          id: item.product_id,
          cells: [
            <Link key={item.product_id} href={`/dashboard/catalog/products/${item.product_id}/edit`} className="flex items-center gap-3 hover:underline">
              {item.image_url && <Image src={item.image_url} alt="" unoptimized width={40} height={40} className="size-10 rounded-md object-contain" />}
              <span>{item.name}<small className="block text-[#e0bd83]">{item.product_code}</small></span>
            </Link>,
            ...sorts.map(key => item[productField[key]]?.toLocaleString(locale)),
          ],
        }))} />
      )}</ReportResult>
    </>
  );
}
