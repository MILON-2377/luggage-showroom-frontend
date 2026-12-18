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
    <div className="flex flex-wrap items-center gap-2">
      {OPTIONS.map((opt) => {
        const active = minRating === opt.value;
        return (
          <button
            key={opt.label}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              active
                ? "border-primary bg-primary text-white"
                : "border-border bg-surface text-secondary hover:border-primary/40 hover:text-primary"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}