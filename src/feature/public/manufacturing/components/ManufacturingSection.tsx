"use client";

import "./workshop.css";
import {
  ChevronDown,
  Factory,
  Layers3,
  PencilRuler,
  Settings2,
  PackageCheck,
  ClipboardList,
} from "lucide-react";
import WorkshopStory from "./shared/WorkshopStory";
import { useState } from "react";

import { useLanguage } from "@/src/providers";
import type {
  ManufacturingCopy,
  ManufacturingData,
} from "../types/manufacturing.types";
import CustomManufacturing from "./capabilities/CustomManufacturing";
import ManufacturingInquiryCta from "./conversion/ManufacturingInquiryCta";
import ManufacturingHero from "./hero/ManufacturingHero";
import FactoryGallery from "./overview/FactoryGallery";
import PackagingAndDispatch from "./process/PackagingAndDispatch";
import ProductionCategories from "./production-categories/ProductionCategories";

const chapterIcons = [
  Factory,
  Layers3,
  PencilRuler,
  Settings2,
  PackageCheck,
  ClipboardList,
];

// Track the section crossing the reading line below the site header.
function trackChapter(menu: HTMLDetailsElement | null) {
  if (!menu) return;
  const links = Array.from(menu.querySelectorAll("a"));
  const chapters = links.map(
    (link) => document.getElementById(link.hash.slice(1))!,
  );
  const label = menu.querySelector("strong")!;
  const number = menu.querySelector("summary span")!;
  let current = -1;
  let frame = 0;
  function paint() {
    frame = 0;
    const line = Math.max(145, window.innerHeight * 0.28);
    let active = 0;
    chapters.forEach((chapter, index) => {
      if (chapter.getBoundingClientRect().top <= line) active = index;
    });
    if (current === active) return;
    links[current]?.removeAttribute("aria-current");
    current = active;
    links[active].setAttribute("aria-current", "location");
    label.textContent = links[active].textContent;
    number.textContent = String(active + 1).padStart(2, "0");
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  paint();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

export default function ManufacturingSection({
  data,
  copy: providedCopy,
}: {
  data: ManufacturingData;
  copy?: ManufacturingCopy;
}) {
  const { t, locale } = useLanguage();
  const copy = providedCopy ?? t.manufacturingPage;
  const [selected, setSelected] = useState("");

  const labels = locale.startsWith("zh")
    ? [
        "工厂概况",
        "产品图集",
        "设计与规划",
        "生产工艺",
        "质检与发货",
        "项目咨询",
      ]
    : [
        "Factory",
        "Collection",
        "Development",
        "Production",
        "Quality & dispatch",
        "Plan a project",
      ];
  const chapters = [
    <>
      <WorkshopStory
        scene="community"
        content={copy.responsible}
        id="manufacturing-overview"
      />
      <FactoryGallery copy={copy} images={data.gallery} />
    </>,
    <>
      <ProductionCategories
        copy={copy}
        selected={selected}
        onSelect={setSelected}
        allowLocalPreview={Boolean(data.allowLocalPreview)}
      />
    </>,
    <>
      <WorkshopStory scene="brief" content={copy.planning} />
      <WorkshopStory scene="schedule" content={copy.capacity} />
    </>,
    <>
      <WorkshopStory
        scene="material"
        content={copy.stages.material}
        id="manufacturing-process"
      />
      <WorkshopStory scene="cutting" content={copy.stages.cutting} />
      <WorkshopStory scene="branding" content={copy.stages.branding} />
    </>,
    <>
      <WorkshopStory scene="quality" content={copy.stages.quality} />
      <PackagingAndDispatch copy={copy} />
    </>,
    <>
      <CustomManufacturing copy={copy} href={data.oemOdmHref} />
      <ManufacturingInquiryCta
        copy={copy}
        data={data}
        selected={selected}
        onSelect={setSelected}
      />
    </>,
  ];
  return (
    <main className="workshop w-full overflow-x-clip bg-background text-foreground">
      <ManufacturingHero copy={copy} data={data} />
      <div className="work-reader">
        <details key={locale} ref={trackChapter}>
          <summary>
            <i className="work-dial">
              <svg
                aria-hidden="true"
                viewBox="0 0 40 40"
                fill="none"
                strokeWidth="2.5"
              >
                <circle cx="20" cy="20" r="18" stroke="#f6d59b40" />
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  pathLength={labels.length}
                  stroke="#ffda8a"
                  strokeLinecap="round"
                  strokeDasharray={labels.length}
                />
              </svg>
              <span>01</span>
            </i>
            <strong>{labels[0]}</strong>
            <i aria-hidden="true" className="work-monogram">
              CC
            </i>
            <ChevronDown
              className="work-chevron"
              aria-hidden="true"
              size={15}
            />
          </summary>
          <nav>
            {labels.map((name, i) => {
              const Icon = chapterIcons[i];
              return (
                <a
                  key={name}
                  href={"#workshop-" + i}
                  onClick={(event) => {
                    event.currentTarget.closest("details")!.open = false;
                  }}
                >
                  <Icon aria-hidden="true" size={18} strokeWidth={1.6} />
                  {name}
                </a>
              );
            })}
          </nav>
        </details>
      </div>
      {chapters.map((body, index) => (
        <div className="work-chapter" key={index} id={"workshop-" + index}>
          {body}
        </div>
      ))}
    </main>
  );
}
