import Link from "next/link";
import { useLanguage } from "@/src/providers";
import { useDashboardAttention, useDashboardBusinessActivity, useDashboardRecent } from "../hooks/useDashboardReports";
import type { AttentionSummary } from "../types/dashboard-overview.types";
import { ReportResult, ReportTable, ReportTotals } from "./DashboardReportUI";

function reference(resource: string, id: string, label: string | null) {
  const path = resource === "inquiry" ? "inquiries" : resource === "quotation" ? "quotations" : resource === "review" ? "reviews" : null;
  return path ? <Link className="text-[#e0bd83] hover:underline" href={`/dashboard/${path}/${id}`}>{label || id}</Link> : label;
}

function useFeedLabels() {
  const { locale, t } = useLanguage();
  const c = t.dashboardAtelier.report;
  const labels: Record<string, string> = c;
  const format = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });
  return {
    c, locale, statuses: t.dashboardAtelier.statuses,
    date: (time: string | null) => time ? format.format(new Date(time)) : null,
    label: (key: string) => Object.hasOwn(labels, key) ? labels[key] : key.replaceAll("_", " "),
  };
}

export function RecentReport() {
  const query = useDashboardRecent({ inquiry_limit: 5, quotation_limit: 5 });
  const { c, locale, statuses, date } = useFeedLabels();
  return (
    <ReportResult query={query}>{({ inquiries, quotations }) => (
      <>
        {inquiries && <>
          <h4 className="font-serif text-xl">{c.inquiries}</h4>
          <ReportTable headings={[c.number, c.company, c.country, c.assignment, c.stage, c.created]}
            rows={inquiries.map(i => ({
              id: i.id,
              cells: [reference("inquiry", i.id, i.inquiry_number), i.company_name, i.country,
                i.is_assigned ? c.assigned : c.unassigned, statuses[i.status], date(i.created_at)],
            }))} />
        </>}
        {quotations && <>
          <h4 className="font-serif text-xl">{c.quotations}</h4>
          <ReportTable headings={[c.number, c.company, c.stage, c.amount, c.valid, c.created]}
            rows={quotations.map(q => ({
              id: q.id,
              cells: [reference("quotation", q.id, q.quotation_number), q.company_name, statuses[q.status],
                q.total_amount == null ? null : Number(q.total_amount).toLocaleString(locale,
                  q.currency ? { style: "currency", currency: q.currency, currencyDisplay: "code" } : {}),
                date(q.valid_until), date(q.created_at)],
            }))} />
        </>}
        {!inquiries && !quotations && <p>{c.empty}</p>}
      </>
    )}</ReportResult>
  );
}

export function AttentionReport() {
  const query = useDashboardAttention({ limit: 10 });
  const { c, date, label } = useFeedLabels();
  const colors = { critical: "text-rose-200", high: "text-amber-200", medium: "text-[#d2c4af]" };
  return (
    <ReportResult query={query}>{({ summary, items }) => (
      <>
        <ReportTotals values={(Object.keys(summary) as (keyof AttentionSummary)[]).map(key => [c[key], summary[key]])} />
        <ReportTable headings={[c.priority, c.event, c.number, c.due, c.created]} rows={items.map(item => ({
          id: item.id,
          cells: [
            <span key={item.priority} className={colors[item.priority]}>{c[item.priority]}</span>,
            label(item.type), reference(item.resource_type, item.resource_id, item.reference), date(item.due_at), date(item.created_at),
          ],
        }))} />
      </>
    )}</ReportResult>
  );
}

export function BusinessActivityReport() {
  const query = useDashboardBusinessActivity({ limit: 10 });
  const { c, date, label } = useFeedLabels();
  const { t } = useLanguage();
  return (
    <ReportResult query={query}>{({ items }) => (
      <ReportTable headings={[t.dashboardAtelier.time, c.event, c.number]} rows={items.map(item => ({
        id: item.id,
        cells: [date(item.occurred_at), label(item.event), reference(item.resource_type, item.resource_id, item.reference)],
      }))} />
    )}</ReportResult>
  );
}
