import { useState, type FormEvent } from "react";
import { useLanguage } from "@/src/providers";
import type { Currency, DashboardFinancialParams, DashboardOverviewResponse } from "../types/dashboard-overview.types";

export const controlClass = "min-w-0 rounded-lg border border-[#bba27d]/40 bg-[#302724] px-3 py-2 text-sm text-[#eee1c9] [color-scheme:dark]";
const tile = "rounded-2xl border border-[#bba27d]/35 bg-gradient-to-br from-white/10 to-white/[0.02] p-4";

export function DashboardFilters({ value, onApply }: {
  value: DashboardFinancialParams;
  onApply: (value: DashboardFinancialParams) => void;
}) {
  const c = useLanguage().t.dashboardAtelier.report;
  const [invalid, setInvalid] = useState(false);

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const from = String(form.get("from"));
    const to = String(form.get("to"));
    const days = (Date.parse(to) - Date.parse(from)) / 86400000;
    if (!Number.isFinite(days) || days < 0 || days >= 366) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    onApply({ date_from: from, date_to: to, currency: form.get("currency") === "CNY" ? "CNY" : "USD" });
  }

  return (
    <form onSubmit={apply} className="flex flex-wrap items-end gap-3 text-xs text-[#d2c4af]">
      <label className="grid gap-2">{c.from}
        <input type="date" name="from" required defaultValue={value.date_from} className={controlClass} />
      </label>
      <label className="grid gap-2">{c.to}
        <input type="date" name="to" required defaultValue={value.date_to} className={controlClass} />
      </label>
      <label className="grid gap-2">{c.currency}
        <select name="currency" defaultValue={value.currency} className={controlClass}>
          <option>USD</option><option>CNY</option>
        </select>
      </label>
      <button className="rounded-full bg-[#e0bd83] px-5 py-2.5 text-sm font-semibold text-[#301922] hover:bg-[#f7e5c8]">{c.apply}</button>
      <button type="button" className="p-2 text-[#e0bd83] underline underline-offset-4"
        onClick={event => {
          event.currentTarget.form?.reset();
          setInvalid(false);
          onApply({ currency: value.currency });
        }}>
        {c.reset}
      </button>
      {invalid && <p role="alert" className="w-full text-rose-200">{c.rangeError}</p>}
    </form>
  );
}

export function DashboardMetrics({ data }: { data: DashboardOverviewResponse }) {
  const { t, locale } = useLanguage();
  const c = t.dashboardAtelier.report;
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2, signDisplay: "exceptZero" });
  const format = (value: number | string, currency?: Currency) =>
    new Intl.NumberFormat(locale, currency ? { style: "currency", currency, currencyDisplay: "code" } : {}).format(Number(value));
  const keys = ["unique_visitors", "new_inquiries", "quotations_created", "accepted_quotations", "net_payments"] as const;
  const catalog = data.catalog;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between gap-2 text-xs text-[#c6bcad]">
        <span>{data.date_from} – {data.date_to} UTC</span>
        <span>{c.generated} {new Date(data.generated_at).toLocaleString(locale)}</span>
      </div>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {keys.map(key => {
          const metric = data.metrics[key];
          if (!metric) return null;
          const currency = "currency" in metric ? metric.currency : undefined;
          const change = metric.change_percent;
          return (
            <div key={key} className={tile}>
              <dt className="text-sm text-[#d2c4af]">{c[key]}</dt>
              <dd className="my-2 break-words font-serif text-3xl tabular-nums">{format(metric.current, currency)}</dd>
              <dd className="flex flex-wrap justify-between gap-1 text-xs text-[#c6bcad]">
                <span>{c.previous} {format(metric.previous, currency)}</span>
                {change !== null && <span className={change < 0 ? "text-rose-200" : "text-emerald-200"}>{percent.format(change / 100)}</span>}
              </dd>
            </div>
          );
        })}
      </dl>
      {catalog && (
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#d2c4af]">
          <span className="text-[#e0bd83]">{t.dashboardAtelier.catalog} · {c.live}</span>
          {(["total_products", "published_products", "draft_products"] as const).map(key => (
            <span key={key}>{c[key]} <strong>{format(catalog[key])}</strong></span>
          ))}
        </div>
      )}
    </div>
  );
}
