"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Hand, Pause, Play, Plus, X, Check } from "lucide-react";
import { Button, buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

const defaultImages: Record<string, string> = {
  suitcase: "/2.png", "business-luggage": "/1.png", backpack: "/3.png",
  "duffel-bag": "/4.png", handbag: "/bag-closed-pink.png",
};
export interface ProductEngineeringProps { images?: Record<string, string>; artworkSrc?: string }
const control = "size-10 rounded-full border border-[#d3af78]/40 bg-[#431520]/35 text-[#f5ddaf] hover:bg-[#f2d6a1] hover:text-[#4c241d] focus-visible:ring-[#f5d798]";

export default function ProductEngineering({ images = defaultImages, artworkSrc = "/ribbon.webp" }: ProductEngineeringProps) {
  const { t } = useLanguage();
  const c = t.productEngineering;
  const copy = c.campaign;
  const bags = c.categories;
  const count = bags.length;
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [topic, setTopic] = useState<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const detailTrigger = useRef<HTMLButtonElement | null>(null);
  const detailHeading = useRef<HTMLHeadingElement>(null);
  const index = count ? selected % count : 0;
  const bag = bags[index];
  const left = count ? (index + 2) % count : 0;
  const right = count ? (index + count - 1) % count : 0;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync(); media.addEventListener("change", sync);
    const syncTab = () => setTabVisible(!document.hidden);
    syncTab(); document.addEventListener("visibilitychange", syncTab);
    const observer = new IntersectionObserver(entries => setVisible(entries[0]?.isIntersecting ?? false), { threshold: .15 });
    if (section.current) observer.observe(section.current);
    return () => { media.removeEventListener("change", sync); document.removeEventListener("visibilitychange", syncTab); observer.disconnect(); };
  }, []);
  useEffect(() => {
    if (paused || reduceMotion || !visible || !tabVisible || topic !== null || count < 2) return;
    const timer = window.setInterval(() => setSelected(value => (value + 1) % count), 6500);
    return () => clearInterval(timer);
  }, [paused, reduceMotion, visible, tabVisible, topic, count]);
  useEffect(() => { if (topic !== null) detailHeading.current?.focus({ preventScroll: true }); }, [topic]);

  function choose(next: number) { if (count) setSelected((next + count) % count); setPaused(true); }
  function openDetail(next: number, trigger: HTMLButtonElement) { detailTrigger.current = trigger; setTopic(next); }
  function closeDetail() { setTopic(null); detailTrigger.current?.focus({ preventScroll: true }); }
  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button,a") || event.button !== 0) return;
    dragStart.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId);
  }
  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    if (Math.abs(distance) > 45) choose(index + (distance < 0 ? 1 : -1));
    dragStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }
  if (!bag) return null;
  const image = (number: number) => images[bags[number].key] ?? defaultImages[bags[number].key] ?? "/2.png";

  return (
    <section ref={section} id="product-engineering" className="relative isolate overflow-hidden bg-[#f5e9d8] text-[#271d18]" onKeyDown={event => { if (event.key === "Escape" && topic !== null) closeDetail(); }}>
      <Image src={artworkSrc} alt="" fill unoptimized sizes="100vw" className="pointer-events-none -z-10 object-cover object-center"/>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#fff4e2]/35 via-transparent to-[#3c1018]/10"/>
      <div className="relative mx-auto max-w-[1760px] px-5 pb-7 pt-9 sm:px-9 lg:px-14 lg:pb-10 lg:pt-10">
        <header className="relative z-20 flex justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="flex items-center gap-4 font-serif text-[11px] uppercase tracking-[.18em] sm:text-sm">{copy.eyebrow}<span className="h-px w-14 bg-[#836747]" aria-hidden="true"/></p>
            <h2 className="mt-5 font-serif text-[42px] font-normal leading-[.98] tracking-tight sm:text-[60px] lg:text-[76px]">{copy.title}<span className="mt-1 block italic text-[#671b2a]">{copy.highlight}</span></h2>
            <p className="mt-5 max-w-[510px] text-sm leading-6 text-[#44382c] sm:text-base sm:leading-7">{copy.description}</p>
          </div>
          <div className="hidden shrink-0 text-right lg:block">
            <p className="text-[9px] font-medium uppercase tracking-[.2em]">{c.eyebrow} / {String(index + 1).padStart(2,"0")}</p>
            <div className="mt-8 flex justify-end gap-5">{copy.topics.map((label,number) => <Button key={label} variant="ghost" className="h-9 rounded-none border-b border-transparent px-1 text-xs font-normal text-[#3e2a23] hover:border-[#793442] hover:bg-transparent hover:text-[#793442]" aria-expanded={topic === number} aria-controls="engineering-campaign-details" onClick={event => openDetail(number,event.currentTarget)}>{label}</Button>)}</div>
          </div>
        </header>

        <div ref={stage} role="region" aria-label={copy.gallery} tabIndex={0} onPointerDown={startDrag} onPointerUp={endDrag} onPointerCancel={() => { dragStart.current = null; }} onKeyDown={event => { if (event.target !== event.currentTarget) return; if (event.key === "ArrowRight") { event.preventDefault(); choose(index+1); } if (event.key === "ArrowLeft") { event.preventDefault(); choose(index-1); } }} className="relative -mx-4 mt-3 h-[390px] touch-pan-y select-none rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#b4935d] sm:mt-0 sm:h-[520px] lg:-mt-12 lg:h-[570px] lg:cursor-grab lg:active:cursor-grabbing">
          <div aria-hidden="true" className="pointer-events-none absolute bottom-[12%] left-[22%] z-10 h-[52%] w-[59%] -rotate-[17deg] rounded-[50%] border-[2px] border-[#c7a163] shadow-[0_1px_0_#fff1c5,inset_0_1px_0_#fff1c5]"/>
          <button type="button" onClick={() => choose(left)} aria-label={`${copy.select}: ${bags[left].name}`} className="group absolute bottom-[17%] left-0 z-10 h-[55%] w-[29%] rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#793442] sm:left-[1%] sm:h-[65%] sm:w-[26%]"><Image key={image(left)} src={image(left)} alt={bags[left].alt} fill unoptimized draggable={false} sizes="(min-width:1024px) 27vw,30vw" className="object-contain drop-shadow-[0_18px_10px_#37211640] transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transform-none motion-reduce:transition-none"/></button>
          <div className="pointer-events-none absolute bottom-[1%] left-[19%] z-20 h-[89%] w-[64%] sm:left-[20%] sm:w-[61%]"><Image key={bag.key} src={image(index)} alt={bag.alt} fill unoptimized draggable={false} sizes="(min-width:1024px) 65vw,75vw" className="object-contain drop-shadow-[0_30px_12px_#2c171950]"/></div>
          <button type="button" onClick={() => choose(right)} aria-label={`${copy.select}: ${bags[right].name}`} className="group absolute bottom-[16%] right-0 z-10 h-[55%] w-[30%] rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#793442] sm:right-[1%] sm:h-[65%] sm:w-[27%]"><Image key={image(right)} src={image(right)} alt={bags[right].alt} fill unoptimized draggable={false} sizes="(min-width:1024px) 27vw,30vw" className="object-contain drop-shadow-[0_18px_10px_#37211640] transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transform-none motion-reduce:transition-none"/></button>
          <Button variant="ghost" onClick={event => openDetail(0,event.currentTarget)} aria-expanded={topic !== null} aria-controls="engineering-campaign-details" className="group absolute bottom-[34%] left-[48%] z-30 h-auto gap-3 rounded-full border border-white/40 bg-[#2b1e17]/50 p-2 pr-4 text-[#fff1d4] shadow-lg backdrop-blur-md hover:bg-[#4f2630]/80 hover:text-white"><span className="flex size-8 items-center justify-center rounded-full border border-[#fff1c8] bg-gradient-to-br from-[#fff8e5] to-[#ceb187] text-[#4b3022]"><Plus className="size-4 transition-transform group-hover:rotate-90 motion-reduce:transform-none" aria-hidden="true"/></span><span className="hidden text-xs sm:inline">{copy.explore}</span></Button>
        </div>

        <footer className="relative z-30 flex flex-col gap-6 border-t border-[#fff3d7]/30 pt-5 lg:flex-row lg:items-center lg:justify-between lg:gap-7">
          <Link href="/quote?type=custom" className={cn(buttonVariants({variant:"outline"}),"group h-auto min-h-14 shrink-0 justify-between gap-5 self-start rounded-full border-[#edcd91] bg-gradient-to-b from-[#7d2636] to-[#3b101c] py-1.5 pl-6 pr-1.5 font-serif text-lg font-normal text-[#ffedca] shadow-[0_0_0_3px_#5a2f2440,inset_0_1px_0_#fff0bf80,0_5px_12px_#3c111a33] hover:bg-[#7a2434] hover:text-[#fff7e8]")}>{copy.cta}<span className="flex size-11 items-center justify-center rounded-full border border-[#ffebbb] bg-[conic-gradient(from_30deg,#ffe9b9,#b88a4c,#f4d49a,#dfba7b,#ffe9b9)] p-[3px] shadow-[0_3px_0_#8b613b]"><span className="flex size-full items-center justify-center rounded-full border border-[#b0844f] bg-gradient-to-br from-[#fff0cb] to-[#c69a5a] text-[#4b2c21]"><ArrowRight className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" strokeWidth={1.4} aria-hidden="true"/></span></span></Link>
          <div className="flex min-w-0 flex-1 items-center gap-4 rounded-2xl border border-[#fff1d2]/25 bg-[#451220]/60 px-4 py-3 text-[#f8e7c8] backdrop-blur-xl lg:max-w-lg">
            <div className="flex shrink-0 gap-1"><Button variant="ghost" size="icon" className={control} aria-label={c.previous} onClick={() => choose(index-1)} disabled={count<2}><ChevronLeft className="size-4" aria-hidden="true"/></Button><Button variant="ghost" size="icon" className={control} aria-label={paused || reduceMotion ? c.resume : c.pause} aria-pressed={paused || reduceMotion} disabled={reduceMotion} onClick={() => setPaused(value=>!value)}>{paused || reduceMotion ? <Play className="size-3.5" aria-hidden="true"/> : <Pause className="size-3.5" aria-hidden="true"/>}</Button><Button variant="ghost" size="icon" className={control} aria-label={c.next} onClick={() => choose(index+1)} disabled={count<2}><ChevronRight className="size-4" aria-hidden="true"/></Button></div>
            <div className="min-w-0 flex-1 border-l border-[#e5c491]/40 pl-4"><p className="truncate text-xs"><span className="font-serif italic">{String(index+1).padStart(2,"0")}</span><span className="mx-2">—</span>{bag.name}</p><div className="mt-2 h-[2px] bg-[#fff1d2]/25"><div className="h-full bg-[#f2d49b] transition-[width] duration-500 motion-reduce:transition-none" style={{width:`${((index+1)/count)*100}%`}}/></div></div>
          </div>
          <span className="hidden items-center gap-3 rounded-full border border-[#d2b184] bg-[#fff0db]/75 px-5 py-3 font-serif text-base shadow-[inset_0_1px_0_white,0_5px_14px_#3e21131a] backdrop-blur-md xl:inline-flex"><Hand className="size-5" strokeWidth={1.3} aria-hidden="true"/>{copy.drag}</span>
        </footer>

        <div role="group" aria-label={c.categoryLabel} className="relative z-30 mt-5 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">{bags.map((item,number)=><Button key={item.key} variant="ghost" aria-pressed={index===number} onClick={()=>choose(number)} className={cn("h-auto min-h-9 shrink-0 gap-2 rounded-full border px-3 py-2 text-[10px] font-normal backdrop-blur-md",index===number?"border-[#9a5260] bg-[#fff4e4]/90 text-[#6b2535] hover:bg-[#fff4e4]":"border-[#fff2d4]/40 bg-[#401521]/45 text-[#f8e5c6] hover:bg-[#401521]/70 hover:text-white")}><span className="relative h-7 w-9"><Image src={images[item.key]??defaultImages[item.key]??'/2.png'} alt="" fill unoptimized sizes="36px" className="object-contain"/></span>{item.name}</Button>)}</div>

        {topic !== null && <aside id="engineering-campaign-details" role="region" aria-labelledby="engineering-campaign-detail-heading" className="absolute inset-x-5 top-[32%] z-40 mx-auto max-w-md rounded-3xl border border-[#d4b17b] bg-[#fff8eb]/95 p-6 shadow-[0_25px_80px_#2c111966,inset_0_1px_0_white] backdrop-blur-2xl sm:inset-x-auto sm:right-10 sm:w-[390px] sm:p-8"><Button variant="ghost" size="icon" className="absolute right-3 top-3 rounded-full text-[#704535] hover:bg-[#eadcc7]" aria-label={copy.close} onClick={closeDetail}><X className="size-4" aria-hidden="true"/></Button><p className="pr-8 text-[10px] uppercase tracking-[.2em] text-[#90653e]">{copy.topics[topic]}</p><h3 ref={detailHeading} tabIndex={-1} id="engineering-campaign-detail-heading" className="mt-4 font-serif text-3xl leading-tight outline-none">{bag.title}</h3><p className="mt-4 text-xs leading-7 text-[#796554]">{bag.description}</p><ul className="mt-5 space-y-3 border-t border-[#c3a473]/30 pt-5">{bag.details.map(detail=><li key={detail} className="flex gap-3 text-xs leading-6 text-[#4c3b30]"><Check className="mt-1 size-4 shrink-0 text-[#986d3d]" aria-hidden="true"/>{detail}</li>)}</ul></aside>}
      </div>
    </section>
  );
}
