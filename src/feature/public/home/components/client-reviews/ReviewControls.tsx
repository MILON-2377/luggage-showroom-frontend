type ReviewControlsProps = {
  onPrev: () => void;
  onNext: () => void;
};

export function ReviewControls({ onPrev, onNext }: ReviewControlsProps) {
  return (
    <div className="mt-6 flex items-center justify-between">
      <div className="text-xs font-medium uppercase tracking-widest text-secondary">
        What our partners say
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Move reviews left"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
        >
          ←
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Move reviews right"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 hover:bg-accent"
        >
          →
        </button>
      </div>
    </div>
  );
}