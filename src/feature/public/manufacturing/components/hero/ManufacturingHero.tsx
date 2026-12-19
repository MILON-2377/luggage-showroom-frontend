"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Minus, Pause, Play, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/src/providers";
import type { CopyProps, ManufacturingData } from "../../types/manufacturing.types";
const folder = "/manufacturing-atelier/story";
const scenes = ["materials", "stitching", "finishing"].map(name => folder + "/" + name + ".webp");

export default function ManufacturingHero({ copy }: CopyProps & { data: ManufacturingData }) {
  const { locale, t: dictionary } = useLanguage();
  const t = dictionary.manufacturingPage.hero;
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

  return <div className="bg-[linear-gradient(#fff4e970,#fff4e970),url('/manufacturing-atelier/background.webp')] bg-cover bg-top-left font-[family-name:Georgia,Times_New_Roman,Songti_SC,SimSun,serif] text-[#30170f] [&_button]:cursor-pointer [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-[#d59837] motion-reduce:[&_*]:transition-none" lang={locale}>
    <section className="mx-auto grid max-w-[2100px] min-[851px]:grid-cols-[34%_66%]">
      <div className="flex flex-col items-start justify-center px-[6vw] pt-10 pb-[30px] min-[851px]:pt-[clamp(54px,6vw,120px)] min-[851px]:pr-[2vw] min-[851px]:pb-[clamp(36px,4vw,85px)] min-[851px]:pl-[3vw] min-[1101px]:pl-[4vw]">
        <p className="flex items-center gap-[1em] font-sans text-[clamp(11px,1vw,18px)] font-semibold tracking-[.21em] text-[#76132a] uppercase before:h-px before:w-[3.5vw] before:bg-[#a67232]">{t.eyebrow}</p>
        <h1 className="my-[.45em] text-[clamp(43px,10vw,68px)] leading-[1.02] font-normal tracking-[-.055em] min-[851px]:text-[min(4.65vw,98px)] [&:lang(zh)]:leading-[1.22] [&:lang(zh)]:tracking-normal">{t.title} <em className="block text-[#76132a]">{t.highlight}</em></h1>
        <p className="max-w-[52ch] text-[18px] leading-[1.43] text-pretty min-[851px]:max-w-[35ch] min-[851px]:text-[clamp(17px,1.42vw,29px)]">{t.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 text-[clamp(18px,1.5vw,29px)] min-[851px]:mt-[clamp(34px,4vw,90px)] min-[851px]:flex-col min-[851px]:items-start min-[851px]:gap-[1.3em]">
          <a className="group flex items-center gap-[1em] rounded-full border border-[#d6a757] bg-[linear-gradient(165deg,#9c2440,#590016_60%,#801e34)] py-[.35em] pr-[.4em] pl-[1.35em] text-[#fff4db] shadow-[inset_0_1px_2px_#fff5,0_5px_12px_#48100830] transition-transform hover:-translate-y-[3px]" href="#manufacturing-inquiry">{t.primary}<span className="grid size-[1.85em] place-items-center rounded-full bg-[linear-gradient(130deg,#fff1bc,#cb8734)] text-[#441719] transition-transform duration-350 group-hover:rotate-45"><ArrowUpRight size={21}/></span></a>
          <a className="inline-flex items-center gap-[.45em] border-b italic [&_svg]:transition-transform hover:[&_svg]:translate-y-[3px]" href="#manufacturing-process">{t.secondary} <ArrowDown size={18}/></a>
        </div>
      </div>
      <div className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-tl-[18vw] border-t-2 border-l-2 border-[#d2a153] bg-[#160e0b] font-sans text-white min-[851px]:rounded-tl-[min(14vw,300px)]" ref={gallery} role="region" aria-label={t.gallery}>
        <div className="group/stage relative min-h-[60vw] flex-1 [--focus-x:calc(var(--photo-width)*.47)] [--focus-y:calc(var(--photo-height)*.4)] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-1/5 after:bg-linear-to-b after:from-transparent after:to-[#160e0b] data-[tracking]:cursor-crosshair data-[tracking]:overflow-hidden min-[851px]:min-h-[min(34vw,710px)]" ref={stage}
          onPointerDown={locate}
          onPointerMove={locate}
          onPointerCancel={resetLens}
          onPointerLeave={event => {
            if (event.pointerType !== "touch") resetLens();
          }}>
          {scenes.map((src,i) => <Image key={src} src={src} alt={t.descriptions?.[i] ?? t.stages?.[i] ?? t.title} fill unoptimized
            loading={i === 1 ? "eager" : "lazy"} fetchPriority={i === 1 ? "high" : "auto"}
            className="object-cover transition-[opacity,scale] duration-800 aria-hidden:scale-[1.045] aria-hidden:opacity-0 group-data-[tracking]/stage:transition-none" aria-hidden={i !== index}/>)}
          {zoom && <div aria-hidden className="pointer-events-none absolute top-[8%] right-[16%] z-2 aspect-square w-[24%] overflow-hidden rounded-full shadow-[0_0_0_2px_#f4cb82,0_8px_26px_#20100370] min-[851px]:right-[13%] min-[851px]:w-[19%] min-[1101px]:right-[9%] group-data-[tracking]/stage:left-(--focus-x) group-data-[tracking]/stage:top-(--focus-y) group-data-[tracking]/stage:-translate-1/2">
            <div className="absolute top-[calc(50%-var(--focus-y))] left-[calc(50%-var(--focus-x))] h-(--photo-height) w-(--photo-width) origin-[var(--focus-x)_var(--focus-y)] scale-[2.7]">
              <Image src={scenes[index]} alt="" fill unoptimized loading="eager" className="object-cover"/>
            </div>
          </div>}
          <button type="button" className="absolute top-[5%] right-[3%] z-3 grid size-10 place-items-center rounded-full border border-[#e6bc75] bg-[#76132a] transition-colors hover:bg-[#ffe1ad] hover:text-[#36110a] min-[1101px]:top-[7%]" aria-label={t.lens} aria-pressed={zoom}
            onClick={() => {resetLens(); setZoom(!zoom);}}>
            {zoom ? <Minus size={19}/> : <Plus size={19}/>}
          </button>
        </div>
        <div className="flex flex-col items-center gap-4 px-[5vw] pb-5 min-[851px]:px-[4vw] min-[1101px]:flex-row min-[1101px]:gap-[1.5vw] min-[1101px]:pr-[2vw] min-[1101px]:pb-[1.7vw]">
          <div className="grid w-full flex-1 grid-cols-3 gap-[9px] border-b border-[#d5b88785] min-[851px]:gap-3 min-[1101px]:gap-[1vw]">
            {scenes.map((src,i) => <button key={src} className="group relative pt-[.4em] pb-[.65em] text-[clamp(14px,1.17vw,24px)] after:absolute after:-bottom-0.5 after:left-[30%] after:h-1 after:w-2/5 after:scale-x-0 after:bg-[#efc575] after:transition-transform aria-pressed:text-[#ffe7b5] aria-pressed:after:scale-x-100" type="button" aria-pressed={i === index} onClick={() => select(i)}>
              <span className="relative mb-[.4em] block aspect-[1.55] overflow-hidden rounded-[10px] border border-white/50 group-aria-pressed:ring-2 group-aria-pressed:ring-[#ecc478] min-[851px]:aspect-[1.95]"><Image className="object-cover transition-transform duration-500 group-hover:scale-[1.09]" src={src} alt="" fill unoptimized/></span>{t.stages?.[i] ?? copy.hero.title}
            </button>)}
          </div>
          <div className="flex gap-1.5 [&_button]:grid [&_button]:size-10 [&_button]:place-items-center [&_button]:rounded-full [&_button]:border [&_button]:border-[#fff9e3] [&_button]:bg-[#18090566] [&_button]:transition-colors [&_button:hover]:bg-[#ffe1ad] [&_button:hover]:text-[#36110a]">
            <button type="button" aria-label={copy.photos.previous} onClick={() => select(index - 1)}><ChevronLeft size={18}/></button>
            <button type="button" aria-label={playing ? copy.hero.pause : copy.hero.play} onClick={() => {resetLens(); setPlaying(!playing);}}>
              {playing ? <Pause size={16}/> : <Play size={16}/>}
            </button>
            <button type="button" aria-label={copy.photos.next} onClick={() => select(index + 1)}><ChevronRight size={18}/></button>
          </div>
        </div>
      </div>
    </section>
    <section className="group/team grid gap-[4.5vw] bg-background bg-[radial-gradient(ellipse_at_0%_100%,rgba(255,255,255,0.8),transparent_65%)] p-[6vw] text-foreground min-[851px]:grid-cols-[56fr_44fr] min-[851px]:px-[3vw] min-[851px]:py-[1.3vw]">
      <div className="relative min-h-[48vw] overflow-hidden min-[851px]:min-h-[22vw]"><Image className="object-cover object-[center_44%] transition-transform duration-1000 group-hover/team:scale-[1.035]" src={folder + "/team.webp"} alt={t.factory} fill unoptimized/></div>
      <div className="self-center py-[1vw] text-[clamp(17px,1.4vw,26px)]">
        <p className="font-sans text-[clamp(11px,1vw,18px)] font-semibold tracking-[.21em] text-[#76132a] uppercase">{copy.company.name}</p>
        <h2 className="my-[.3em] text-[clamp(34px,8vw,54px)] leading-[1.02] font-normal tracking-[-.055em] min-[851px]:text-[clamp(34px,4vw,84px)] [&:lang(zh)]:tracking-normal [&:lang(zh)]:leading-[1.22]">{t.team} <em className="block text-[#76132a]">{t.emphasis}</em></h2>
        <a className="inline-flex items-center gap-[.45em] border-b italic [&_svg]:transition-transform hover:[&_svg]:translate-y-[3px]" href="#manufacturing-overview">{t.meet} <ArrowUpRight size={18}/></a>
      </div>
    </section>
  </div>;
}
