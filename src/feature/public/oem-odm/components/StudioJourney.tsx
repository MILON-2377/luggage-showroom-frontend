"use client";

import Image from "next/image";
import {
  ClipboardPenLine,
  ScanLine,
  ShoppingBag,
  Stamp,
  Factory,
  PackageCheck,
  PenTool,
  Tags,
  Package,
  SwatchBook,
  Scissors,
  FileCheck2,
  Search,
  Pause,
  Play,
  ScanSearch,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Section, SectionHeading } from "./OemOdmUi";
import type { CopyProps } from "../types/oem-odm.types";

const symbols = {
  process: [
    ClipboardPenLine,
    ScanLine,
    ShoppingBag,
    Stamp,
    Factory,
    PackageCheck,
  ],
  branding: [PenTool, Tags, Package],
  sample: [ClipboardPenLine, ScanSearch, BadgeCheck],
  quality: [SwatchBook, Scissors, FileCheck2],
};
const photos = ["materials", "stitching", "finishing"];

function animatePath(root: HTMLDivElement | null) {
  if (!root) return;
  const panel = root;
  const list = panel.querySelector<HTMLElement>(".studio-track")!;
  const cards = Array.from(list.querySelectorAll("li"));
  const [rail, trail] = list.querySelectorAll("path[data-line]");
  const pointer = list.querySelector<HTMLElement>("[data-pointer]")!;
  const button = panel.querySelector("button")!;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const images = panel.querySelectorAll("[data-photo]");
  let paused = media.matches,
    visible = false,
    start = 0,
    elapsed = 0,
    frame = 0,
    active = -1;
  let distances: number[] = [];
  const duration = 3500;
  function position() {
    if (!distances.length) return;
    const stage = Math.floor(elapsed / duration);
    const t = Math.min(1, Math.max(0, ((elapsed % duration) - 2350) / 1150));
    const eased = t * t * (3 - 2 * t);
    const from = distances[stage];
    const distance = from + ((distances[stage + 1] ?? from) - from) * eased;
    const point = (rail as SVGPathElement).getPointAtLength(distance);
    pointer.style.transform =
      "translate3d(" + point.x + "px," + point.y + "px,0)";
    pointer.style.opacity = String(stage === cards.length - 1 ? 1 - eased : 1);
    trail.setAttribute("stroke-dasharray", distance + " 10000");
    const next = stage + Number(eased > 0.72 && stage < cards.length - 1);
    if (active === next) return;
    active = next;
    cards.forEach((el, i) => el.toggleAttribute("data-active", i === active));
    images.forEach((el, i) => el.toggleAttribute("data-active", i === active));
  }
  function measure() {
    const box = list.getBoundingClientRect();
    const points = cards.map((card) => {
      const rect = card.querySelector("[data-node]")!.getBoundingClientRect();
      return [
        rect.left + rect.width / 2 - box.left,
        rect.top + rect.height / 2 - box.top,
      ];
    });
    let d = "";
    distances = points.map(([x, y], i) => {
      if (i === 0) d = "M " + x + " " + y;
      else if (i === 3 && Math.abs(points[1][0] - points[0][0]) > 10) {
        const edge = box.width - 4;
        d +=
          " H " +
          (edge - 17) +
          " q 17 0 17 17 V " +
          (y - 17) +
          " q 0 17 -17 17 H " +
          x;
      } else d += " L " + x + " " + y;
      rail.setAttribute("d", d);
      return (rail as SVGPathElement).getTotalLength();
    });
    trail.setAttribute("d", d);
    position();
  }
  function advance(time: number) {
    if (start)
      elapsed =
        (elapsed + Math.min(time - start, 100)) % (cards.length * duration);
    start = time;
    position();
    frame = requestAnimationFrame(advance);
  }
  function sync() {
    cancelAnimationFrame(frame);
    start = 0;
    button.setAttribute(
      "aria-label",
      paused ? button.dataset.play! : button.dataset.pause!,
    );
    button.setAttribute("aria-pressed", String(paused));
    if (visible && !paused) frame = requestAnimationFrame(advance);
  }
  function reduce() {
    paused = media.matches;
    sync();
  }
  button.onclick = () => {
    paused = !paused;
    sync();
  };
  const resize = new ResizeObserver(measure);
  resize.observe(list);
  cards.forEach((card) => resize.observe(card));
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  view.observe(list);
  media.addEventListener("change", reduce);
  sync();
  return () => {
    view.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    media.removeEventListener("change", reduce);
    button.onclick = null;
  };
}

export default function StudioJourney({
  copy,
  kind,
  pause,
  play,
}: CopyProps & { kind: keyof typeof symbols; pause: string; play: string }) {
  const c = copy[kind];
  const Runner =
    kind === "quality"
      ? Search
      : kind === "branding"
        ? PenTool
        : kind === "sample"
          ? ScanSearch
          : Stamp;
  return (
    <Section>
      <div
        className="studio-journey"
        data-kind={kind}
        ref={animatePath}
        key={c.title}
      >
        <div className="flex items-start justify-between gap-3">
          <SectionHeading {...c} />
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 rounded-full text-[#76172e]"
            data-play={play}
            data-pause={pause}
            aria-label={pause}
          >
            <Pause />
            <Play />
          </Button>
        </div>
        <div className="studio-sequence">
          {kind === "sample" && (
            <div className="sample-frame" aria-hidden>
              <div>
                {photos.map((photo, i) => (
                  <Image
                    key={photo}
                    fill
                    unoptimized
                    src={"/manufacturing-atelier/story/" + photo + ".webp"}
                    alt=""
                    data-photo={i}
                  />
                ))}
              </div>
            </div>
          )}
          <div className="studio-track">
            <svg aria-hidden className="studio-rail">
              <path data-line="" />
              <path data-line="" />
            </svg>
            <span data-pointer="" aria-hidden>
              <span>
                <Runner strokeWidth={1.6} />
              </span>
            </span>
            <ol>
              {c.items.map((item, i) => {
                const Icon: LucideIcon = symbols[kind][i] ?? BadgeCheck;
                return (
                  <li key={i}>
                    <span data-node="">
                      <Icon strokeWidth={1.5} />
                    </span>
                    <article>
                      <span className="studio-number">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-serif text-2xl">{item.title}</h3>
                      <p className="mt-3 text-base leading-7">
                        {item.description}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
        {kind === "quality" && (
          <p className="mt-8 max-w-3xl text-sm leading-7 text-[#6b5747]">
            {copy.quality.note}
          </p>
        )}
      </div>
    </Section>
  );
}
