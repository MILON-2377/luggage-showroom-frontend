"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Minus, Pause, Play, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/src/providers";
import type { CopyProps, ManufacturingData } from "../../types/manufacturing.types";
import "./ManufacturingHero.css";

const words = {
  en: {
    eyebrow: "OEM & ODM Manufacturing", title: "From sample", accent: "to production.",
    body: "We start with your sketch or reference sample. Together, we refine the materials, construction and finish. Once you approve the sample, our team uses it to check each batch before packing.",
    action: "Discuss your project", process: "Explore the process",
    stages: ["Materials", "Stitching", "Finishing"],
    descriptions: ["Aligning the printed fabric with a foam panel", "Stitching the red trim around a pencil case", "Checking the zipper on a finished case"],
    lens: "Magnify detail", gallery: "Manufacturing stages",
    team: "The people behind", emphasis: "each piece.", meet: "Meet the team",
    factory: "Workshop illustration showing a team preparing zipper tape and components",
  },
  zh: {
    eyebrow: "OEM 与 ODM 箱包制造", title: "从样品开发", accent: "到批量生产",
    body: "从您提供的草图或参考样品出发，我们与您一起确定材料、结构和表面处理工艺。样品经您确认后，我们会在包装前对照确认样检查每批产品。",
    action: "洽谈您的项目", process: "了解生产流程",
    stages: ["备料", "缝制", "成品检验"],
    descriptions: ["将印花面料与泡棉对齐", "沿笔盒边缘缝制红色包边", "检查成品笔盒的拉链"],
    lens: "放大工艺细节", gallery: "生产工序",
    team: "每件产品背后的", emphasis: "匠心团队", meet: "认识我们的团队",
    factory: "车间示意图，工人正在准备拉链带和配件",
  },
};
const folder = "/manufacturing-atelier/story";
const scenes = ["materials", "stitching", "finishing"].map(name => folder + "/" + name + ".webp");

export default function ManufacturingHero({ copy }: CopyProps & { data: ManufacturingData }) {
  const { locale } = useLanguage();
  const t = words[locale];
  const [index, setIndex] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [zoom, setZoom] = useState(true);
  const [inspecting, setInspecting] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const resize = new ResizeObserver(([entry]) => {
      const {width, height} = entry.contentRect;
      const node = entry.target as HTMLElement;
      node.style.setProperty("--photo-width", width + "px");
      node.style.setProperty("--photo-height", height + "px");
    });
    if (stage.current) resize.observe(stage.current);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (gallery.current) observer.observe(gallery.current);
    return () => {
      preference.removeEventListener("change", sync);
      observer.disconnect();
      resize.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || inspecting) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % scenes.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [playing, visible, inspecting]);

  function resetLens() {
    stage.current?.style.removeProperty("--focus-x");
    stage.current?.style.removeProperty("--focus-y");
    stage.current?.removeAttribute("data-tracking");
    setInspecting(false);
  }

  function locate(event: React.PointerEvent<HTMLDivElement>) {
    if (!zoom || (event.target as Element).closest("button")) return;
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.style.setProperty("--focus-x", Math.min(1, Math.max(0, x)) * rect.width + "px");
    node.style.setProperty("--focus-y", Math.min(1, Math.max(0, y)) * rect.height + "px");
    node.dataset.tracking = "true";
    setInspecting(true);
  }

  function select(next: number) {
    resetLens();
    setPlaying(false);
    setIndex((next + scenes.length) % scenes.length);
  }

  return <div className="atelier-story" lang={locale}>
    <section className="atelier-hero">
      <div className="atelier-intro">
        <p className="atelier-kicker">{t.eyebrow}</p>
        <h1>{t.title} <em>{t.accent}</em></h1>
        <p className="atelier-body">{t.body}</p>
        <div className="atelier-actions">
          <a className="atelier-cta" href="#manufacturing-inquiry">{t.action}<span><ArrowUpRight size={21}/></span></a>
          <a className="atelier-link" href="#manufacturing-process">{t.process} <ArrowDown size={18}/></a>
        </div>
      </div>
      <div className="atelier-gallery" ref={gallery} role="region" aria-label={t.gallery}>
        <div className="atelier-stage" ref={stage}
          onPointerDown={locate}
          onPointerMove={locate}
          onPointerCancel={resetLens}
          onPointerLeave={event => {
            if (event.pointerType !== "touch") resetLens();
          }}>
          {scenes.map((src,i) => <Image key={src} src={src} alt={t.descriptions[i]} fill unoptimized
            loading={i === 1 ? "eager" : "lazy"} fetchPriority={i === 1 ? "high" : "auto"}
            className="atelier-photo" aria-hidden={i !== index}/>)}
          {zoom && <div aria-hidden className="atelier-lens">
            <div className="atelier-enlarged">
              <Image src={scenes[index]} alt="" fill unoptimized loading="eager" className="atelier-detail"/>
            </div>
          </div>}
          <button type="button" className="atelier-pin" aria-label={t.lens} aria-pressed={zoom}
            onClick={() => {resetLens(); setZoom(!zoom);}}>
            {zoom ? <Minus size={19}/> : <Plus size={19}/>}
          </button>
        </div>
        <div className="atelier-controls">
          <div className="atelier-strip">
            {scenes.map((src,i) => <button key={src} type="button" aria-pressed={i === index} onClick={() => select(i)}>
              <span><Image src={src} alt="" fill unoptimized/></span>{t.stages[i]}
            </button>)}
          </div>
          <div className="atelier-transport">
            <button type="button" aria-label={copy.photos.previous} onClick={() => select(index - 1)}><ChevronLeft size={18}/></button>
            <button type="button" aria-label={playing ? copy.hero.pause : copy.hero.play} onClick={() => {resetLens(); setPlaying(!playing);}}>
              {playing ? <Pause size={16}/> : <Play size={16}/>}
            </button>
            <button type="button" aria-label={copy.photos.next} onClick={() => select(index + 1)}><ChevronRight size={18}/></button>
          </div>
        </div>
      </div>
    </section>
    <section className="atelier-team">
      <div><Image src={folder + "/team.webp"} alt={t.factory} fill unoptimized/></div>
      <div>
        <p>{copy.company.name}</p>
        <h2>{t.team} <em>{t.emphasis}</em></h2>
        <a className="atelier-link" href="#manufacturing-overview">{t.meet} <ArrowUpRight size={18}/></a>
      </div>
    </section>
  </div>;
}
