import { Check, Pause, Play } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import StudioModel from "./StudioModel";
import { Section, SectionHeading } from "./OemOdmUi";
import type {
  CopyProps,
  OemOdmData,
  Selection,
  ColorId,
  MaterialId,
} from "../types/oem-odm.types";

// The slideshow only changes the display. Explicit swatch clicks still use onColor.
function cycleFinishes(panel: HTMLDivElement | null) {
  if (!panel) return;
  const model = panel.querySelector<HTMLElement>('[data-model="rose"]')!;
  const swatches = Array.from(
    panel.querySelectorAll<HTMLButtonElement>("[data-swatch]"),
  );
  const toggle = panel.querySelector<HTMLButtonElement>("[data-slideshow]")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let index = Math.max(
    0,
    swatches.findIndex((s) => s.dataset.swatch === model.dataset.color),
  );
  let playing = !reduced.matches;
  let visible = false;
  let timer: number | undefined;

  function show(i: number) {
    index = i;
    model.dataset.preview = swatches[i].dataset.swatch;
    swatches.forEach((swatch, n) => {
      swatch.setAttribute("aria-pressed", String(i === n));
    });
  }

  function sync() {
    window.clearInterval(timer);
    toggle.setAttribute("aria-pressed", String(!playing));
    toggle.setAttribute(
      "aria-label",
      playing ? toggle.dataset.pause! : toggle.dataset.play!,
    );
    if (visible && playing && swatches.length > 1) {
      timer = window.setInterval(
        () => show((index + 1) % swatches.length),
        4200,
      );
    }
  }

  function choose(event: MouseEvent) {
    if (!(event.target instanceof Element)) return;
    const option = event.target.closest<HTMLElement>(
      "[data-choice],[data-swatch]",
    );
    if (!option) return;
    const i = swatches.findIndex(
      (s) =>
        s.dataset.swatch === (option.dataset.choice ?? option.dataset.swatch),
    );
    if (i < 0) return;
    playing = false;
    show(i);
    sync();
  }

  function pauseForMotion() {
    if (reduced.matches) {
      playing = false;
      sync();
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(model);
  toggle.onclick = () => {
    playing = !playing;
    sync();
  };
  panel.addEventListener("click", choose);
  reduced.addEventListener("change", pauseForMotion);
  if (swatches.length) show(index);
  sync();
  return () => {
    observer.disconnect();
    window.clearInterval(timer);
    panel.removeEventListener("click", choose);
    reduced.removeEventListener("change", pauseForMotion);
    toggle.onclick = null;
    delete model.dataset.preview;
  };
}

export default function MaterialAndFinishSelector({
  copy,
  data,
  selection,
  onColor,
  onMaterial,
  pause,
  play,
}: CopyProps & {
  data: OemOdmData;
  selection: Selection;
  onColor: (v: ColorId) => void;
  pause: string;
  play: string;
  onMaterial: (v: MaterialId) => void;
}) {
  const c = copy.materials;

  return (
    <Section>
      <div
        key={c.title}
        ref={cycleFinishes}
        className="grid items-center gap-14 lg:grid-cols-2"
      >
        <div>
          <SectionHeading {...c} />
          <fieldset className="mt-8">
            <legend className="mb-4 text-base font-medium">{c.color}</legend>
            <div className="flex flex-wrap gap-3">
              {data.colors.map((option) => (
                <Button
                  key={option.id}
                  data-choice={option.id === "rose" ? "original" : option.hex}
                  variant="outline"
                  size="icon"
                  onClick={() => onColor(option.id)}
                  aria-label={c.colors[option.id]}
                  aria-pressed={selection.color === option.id}
                  className="size-12 rounded-full border-white shadow-[0_4px_0_#c9b995]"
                  style={{
                    backgroundColor: option.hex,
                    color: option.id === "sand" ? "#332818" : "#fff",
                  }}
                >
                  {selection.color === option.id && (
                    <Check aria-hidden="true" />
                  )}
                </Button>
              ))}
            </div>
            <p className="mt-4 text-sm text-secondary">
              {c.colors[selection.color]}
            </p>
          </fieldset>
          <fieldset className="mt-7">
            <legend className="mb-4 text-base font-medium">{c.material}</legend>
            <div className="flex flex-wrap gap-3">
              {data.materials.map((id) => (
                <Button
                  key={id}
                  variant={selection.material === id ? "default" : "outline"}
                  aria-pressed={selection.material === id}
                  onClick={() => onMaterial(id)}
                >
                  {c.materials[id]}
                </Button>
              ))}
            </div>
          </fieldset>
          <p className="mt-7 text-sm leading-7 text-secondary">{c.note}</p>
        </div>
        <div className="mx-auto w-full max-w-lg px-2 pb-4">
          <StudioModel
            copy={copy}
            color={
              selection.color === "rose"
                ? "original"
                : (data.colors.find((c) => c.id === selection.color)?.hex ??
                  "#c2a56e")
            }
            material={selection.material}
          >
            <div
              className="finish-carousel"
              role="group"
              aria-label={c.preview}
            >
              <span className="finish-caption">{c.preview}</span>
              <div className="finish-options">
                {data.colors.map((option) => (
                  <Button
                    key={option.id}
                    variant="ghost"
                    size="icon"
                    className="finish-swatch"
                    data-swatch={option.id === "rose" ? "original" : option.hex}
                    aria-label={c.colors[option.id]}
                    title={c.colors[option.id]}
                    onClick={() => onColor(option.id)}
                  >
                    <span style={{ backgroundColor: option.hex }} />
                    <span className="finish-name" aria-hidden>
                      {c.colors[option.id]}
                    </span>
                  </Button>
                ))}
                <Button
                  size="icon"
                  variant="ghost"
                  data-slideshow=""
                  data-play={play}
                  data-pause={pause}
                  aria-label={pause}
                  className="ml-1 rounded-full border border-[#d5ac74] text-white hover:bg-white/15"
                >
                  <Pause />
                  <Play />
                </Button>
              </div>
            </div>
          </StudioModel>
        </div>
      </div>
    </Section>
  );
}
