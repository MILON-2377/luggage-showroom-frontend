import { Clock3 } from "lucide-react";

import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/src/components/ui/table";
import { useLanguage } from "@/src/providers";
import type { DashboardActivityRow } from "../types/dashboard-overview.types";
import { DashboardActivitySkeleton } from "./DashboardOverviewSkeleton";

function badgeColor(status: string) {
  switch (status) {
    case "published":
    case "approved":
    case "accepted":
    case "won":
      return "border-emerald-300/30 bg-emerald-400/10 text-emerald-200";
    case "rejected":
    case "lost":
    case "spam":
    case "cancelled":
      return "border-rose-300/30 bg-rose-400/10 text-rose-200";
    case "new":
    case "pending":
    case "in_progress":
    case "quoted":
    case "sent":
      return "border-[#c6a971]/30 bg-[#c6a971]/10 text-[#e0c491]";
    default:
      return "border-[#bfb29f]/30 bg-[#bfb29f]/10 text-[#cec3b4]";
  }
}

export function DashboardActivityTable({ rows, loading }: {
  rows: DashboardActivityRow[];
  loading: boolean;
}) {
  const { t, locale } = useLanguage();
  const c = t.dashboardAtelier;
  const formatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const statuses: Record<string, string> = c.statuses;

  return (
    <section aria-labelledby="atelier-activity-title" aria-busy={loading}>
      <div className="mb-4 flex items-center gap-6">
        <h2 id="atelier-activity-title" className="font-serif text-2xl sm:text-3xl">{c.activity}</h2>
        <div aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#c9a873]/60 to-transparent" />
      </div>
      {loading && <span role="status" className="sr-only">{c.loadingActivity}</span>}
      <div className="overflow-hidden rounded-[22px] border border-[#bba27d]/40 bg-white/[0.035] shadow-[inset_0_1px_0_#ffffff10] [&_th]:text-[#d2c4af] [&_td]:text-[#ded2bd] [&_tr]:border-[#9c8867]/25 [&_tr:hover]:bg-[#d7b57c]/5">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{c.time}</TableHead>
              <TableHead>{c.area}</TableHead>
              <TableHead>{c.action}</TableHead>
              <TableHead>{c.status}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? <DashboardActivitySkeleton /> : rows.length ? rows.map((row) => {
              const time = new Date(row.time);
              const status = row.status.trim().toLowerCase();
              const label = Object.hasOwn(statuses, status)
                ? statuses[status]
                : row.status.trim().replace(/[_-]+/g, " ") || c.unknownStatus;
              return (
                <TableRow key={`${row.area}:${row.id}`}>
                  <TableCell className="whitespace-nowrap">
                    <time dateTime={row.time}>
                      {Number.isNaN(time.getTime()) ? "—" : formatter.format(time)}
                    </time>
                  </TableCell>
                  <TableCell>{c.areas[row.area]}</TableCell>
                  <TableCell>{c.actions[row.action]}</TableCell>
                  <TableCell>
                    <span className={`inline-flex whitespace-nowrap rounded-md border px-2 py-1 text-xs ${badgeColor(status)}`}>
                      {label}
                    </span>
                  </TableCell>
                </TableRow>
              );
            }) : (
              <TableRow>
                <TableCell colSpan={4}>
                  <div className="flex items-center justify-center gap-3 py-6 text-xs text-[#bfb29f]">
                    <Clock3 className="size-4 text-[#c6a66e]" aria-hidden="true" />
                    {c.emptyActivity}
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
