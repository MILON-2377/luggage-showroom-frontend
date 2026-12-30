import { TableCell, TableRow } from "@/src/components/ui/table";
import { useLanguage } from "@/src/providers";

export function DashboardCollectionSkeleton() {
  const { t } = useLanguage();
  return (
    <>
      <span role="status" className="sr-only">{t.dashboardAtelier.loadingProducts}</span>
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="rounded-t-[160px] rounded-b-[26px] border border-[#b69a70]/50 bg-[#b2915c]/10 p-[5px] motion-safe:animate-pulse"
        >
          <div className="aspect-[.90/1] rounded-t-[154px] rounded-b-[14px] bg-[#30251c]" />
          <div className="rounded-b-[21px] bg-[#211e1c] px-4 pt-5 pb-4">
            <div className="h-3.5 w-1/2 rounded bg-[#c8ad88]/20" />
            <div className="mt-2 h-[60px] rounded bg-[#ead6b6]/10" />
            <div className="mt-4 flex items-center justify-between border-t border-[#d7b77e]/25 pt-4">
              <div className="h-4 w-1/3 rounded bg-[#ead6b6]/20" />
              <div className="size-11 rounded-full bg-[#eac78c]/30" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export function DashboardActivitySkeleton() {
  return Array.from({ length: 10 }, (_, index) => (
    <TableRow key={index} aria-hidden="true" className="motion-safe:animate-pulse">
      {["w-32", "w-20", "w-16", "w-24"].map((width) => (
        <TableCell key={width}>
          <div className={`h-6 rounded-md bg-[#d7b77e]/10 ${width}`} />
        </TableCell>
      ))}
    </TableRow>
  ));
}
