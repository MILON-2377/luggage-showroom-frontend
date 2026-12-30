import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";
import { ArrowLeft, ArrowRight } from "lucide-react";

type ReviewControlsProps = {
  onPrev: () => void;
  onNext: () => void;
  index: number;
  total: number;
};

export function ReviewControls({ onPrev, onNext, index, total }: ReviewControlsProps) {
  const { t } = useLanguage();
  return (
    <div className="flex items-center justify-center gap-3 lg:justify-start lg:self-start">
      <Button variant="outline" size="icon" onClick={onPrev} aria-label={t.reviewsPage.previous}
        className="size-12 rounded-full border-current bg-transparent text-inherit hover:bg-[#700d19] hover:text-white">
        <ArrowLeft className="size-5" />
      </Button>
      <Button size="icon" onClick={onNext} aria-label={t.reviewsPage.next}
        className="size-12 rounded-full bg-[#700d19] text-white hover:bg-[#94192a]">
        <ArrowRight className="size-5" />
      </Button>
      <div aria-hidden className="mx-2 h-px w-1/4 max-w-36 bg-[#c69551] lg:flex-1">
        <div className="h-0.5 bg-[#700d19] motion-safe:transition-[width]" style={{ width: total ? ((index + 1) / total) * 100 + "%" : "0%" }} />
      </div>
      <span className="font-serif tracking-widest tabular-nums">
        {String(total ? index + 1 : 0).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}
