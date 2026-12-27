import type { ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { ApiError } from "@/src/lib/api/errors/api-error";
import { useLanguage } from "@/src/providers";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/src/components/ui/table";

export function DashboardError({ error, isFetching, refetch }: Pick<UseQueryResult, "error" | "isFetching" | "refetch">) {
  const c = useLanguage().t.dashboardAtelier;
  const messages: Record<number, string> = {
    401: c.sessionExpired, 403: c.permissionDenied, 422: c.validationError, 429: c.rateLimited,
  };
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[#bba27d]/40 bg-white/[0.035] p-5">
      <p>{error instanceof ApiError ? messages[error.status] ?? c.loadFailed : c.loadFailed}</p>
      <button onClick={() => void refetch()} disabled={isFetching} className="rounded-full border border-[#c5a36b]/70 bg-[#582731] px-4 py-2 text-[#f7e5c8] hover:bg-[#652a36]">
        {isFetching ? c.loading : c.retry}
      </button>
    </div>
  );
}

export function ReportResult<T>({ query, children }: {
  query: UseQueryResult<T>;
  children: (data: T) => ReactNode;
}) {
  const c = useLanguage().t.dashboardAtelier;
  if (query.isPending) return <p role="status" className="py-6 text-center motion-safe:animate-pulse">{c.loading}</p>;
  const denied = query.error instanceof ApiError && [401, 403].includes(query.error.status);
  return (
    <>
      {query.error && <DashboardError error={query.error} refetch={query.refetch} isFetching={query.isFetching} />}
      {!denied && query.data !== undefined && children(query.data)}
    </>
  );
}

export function ReportTable({ headings, rows }: {
  headings: string[];
  rows: { id: string; cells: ReactNode[] }[];
}) {
  const c = useLanguage().t.dashboardAtelier.report;
  if (!rows.length) return <p className="py-5 text-center text-sm text-[#c6bcad]">{c.empty}</p>;
  return (
    <div className="max-h-96 overflow-auto rounded-xl border border-[#bba27d]/30 [&_th]:text-[#d2c4af] [&_td]:text-[#ded2bd] [&_tr]:border-[#9c8867]/25 [&_tr:hover]:bg-[#d7b57c]/5">
      <Table className="whitespace-nowrap tabular-nums">
        <TableHeader><TableRow>{headings.map(h => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader>
        <TableBody>{rows.map(row => (
          <TableRow key={row.id}>
            {row.cells.map((cell, i) => <TableCell key={headings[i]}>{cell ?? "—"}</TableCell>)}
          </TableRow>
        ))}</TableBody>
      </Table>
    </div>
  );
}

export function ReportTotals({ values }: { values: [string, string | number | null][] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {values.map(([title, value]) => value != null && (
        <div key={title} className="rounded-xl bg-[#d7b57c]/5 p-3">
          <dt className="text-xs text-[#c6bcad]">{title}</dt>
          <dd className="mt-1 break-words font-serif text-xl tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
