import { Button } from "@/src/components/ui/button";

type ReviewFiltersProps = {
  minRating: number | undefined;
  onChange: (next: number | undefined) => void;
};

const OPTIONS: Array<{ label: string; value: number | undefined }> = [
  { label: "All Ratings", value: undefined },
  { label: "5 Stars", value: 5 },
  { label: "4+ Stars", value: 4 },
  { label: "3+ Stars", value: 3 },
];

export function ReviewFilters({ minRating, onChange }: ReviewFiltersProps) {
  return (
    <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-1 sm:items-center sm:gap-4 sm:after:h-px sm:after:flex-1 sm:after:bg-linear-to-r sm:after:from-[#b37a39] sm:after:to-transparent">
      {OPTIONS.map((opt) => {
        const active = minRating === opt.value;
        return (
          <Button
            variant="outline"
            aria-pressed={active}
            key={opt.label}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`rounded-full border h-10 px-5 text-sm font-medium transition-colors ${
              active
                ? "border-[#731124] bg-[#731124] text-white shadow-md hover:bg-[#570717] hover:text-white"
                : "border-[#ba874d] bg-white/30 text-[#381b14] hover:border-[#731124] hover:bg-[#fff6e7] hover:text-[#731124]"
            }`}
          >
            {opt.label}
          </Button>
        );
      })}
    </div>
  );
}