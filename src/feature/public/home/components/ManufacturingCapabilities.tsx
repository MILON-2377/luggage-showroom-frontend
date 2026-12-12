"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { PencilRuler, Layers3, Factory, ClipboardCheck, ArrowRight, Plus, Pause, Play, X, Check } from "lucide-react";
import { Button, buttonVariants } from "@/src/components/ui/button";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription } from "@/src/components/ui/dialog";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

export type ManufacturingStage = "development" | "materials" | "production" | "quality";
export interface ManufacturingPhoto { src: string; alt?: string }
export type ManufacturingMedia = Partial<Record<ManufacturingStage, ManufacturingPhoto[]>>;
export interface ManufacturingCapabilitiesProps { media?: ManufacturingMedia; manifestSrc?: string }
const keys: ManufacturingStage[] = ["development", "materials", "production", "quality"];
const icons = [PencilRuler, Layers3, Factory, ClipboardCheck];
const defaults: ManufacturingMedia = {
  development: [{ src: "/manufacturing-atelier/products/shark.webp" }],
  materials: [{ src: "/manufacturing-atelier/products/sequin.webp" }],
  production: [{ src: "/manufacturing-atelier/production/sewing.webp" }],
  quality: [{ src: "/manufacturing-atelier/products/open.webp" }],
};
const gold = "size-10 rounded-full border-[#f0d49c] bg-[conic-gradient(from_30deg,#ffecc6,#bc9258,#eed19a,#ae7d42,#ffecc6)] text-[#4d3021] shadow-[0_3px_0_#916b40,inset_0_1px_0_#fff7e2] hover:bg-[#efd3a3] hover:text-[#4d3021]";
function GoldArrow() { return <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#ffe9b8] bg-[conic-gradient(from_30deg,#fbe4b5,#b78a4d,#f1d5a0,#c79d60,#fbe4b5)] p-[3px] shadow-[0_3px_0_#8a6139]"><span className="relative flex size-full items-center justify-center overflow-hidden rounded-full border border-[#a77d47] bg-gradient-to-br from-[#fce9c4] to-[#c69b5c] text-[#4c3022]"><ArrowRight className="absolute size-5 transition-transform duration-300 group-hover:translate-x-8 motion-reduce:transition-none" strokeWidth={1.3}/><ArrowRight className="absolute size-5 -translate-x-8 transition-transform duration-300 group-hover:translate-x-0 motion-reduce:transition-none" strokeWidth={1.3}/></span></span>; }

function Photo({ src, alt, className = "", zoom = false }: ManufacturingPhoto & { className?: string; zoom?: boolean }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return failed ? <div className="absolute inset-0 flex items-center justify-center bg-[#d4c1a6]"><Factory className="size-14 text-[#765a38]" aria-hidden="true"/></div> : <Image src={src} alt={alt ?? ""} fill unoptimized sizes="(min-width:1024px) 65vw,100vw" onError={() => setFailed(true)} className={cn("object-cover",zoom && "transition-transform duration-700 motion-safe:group-hover:scale-[1.035] motion-reduce:transition-none",className)}/>;
}

export default function ManufacturingCapabilities({ media, manifestSrc = "/manufacturing-atelier/media.json" }: ManufacturingCapabilitiesProps) {
  const { t } = useLanguage();
  const data = t.manufacturing;
  const c = data.atelier;
  const [selected, setSelected] = useState(2);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [localMedia, setLocalMedia] = useState<ManufacturingMedia>({});
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const root = useRef<HTMLElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const popupHeading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pinnedRef = useRef(false);
  const overPopup = useRef(false);
  const overTrigger = useRef(false);
  const opening = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closing = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stage = c.stages[selected];
  const photos = media?.[keys[selected]] ?? localMedia[keys[selected]] ?? defaults[keys[selected]] ?? [];
  const photo = photos[photoIndex % Math.max(photos.length,1)] ?? defaults.production![0];
  const proof = c.proof;

  useEffect(() => {
    const controller = new AbortController();
    if (!media && manifestSrc) fetch(manifestSrc, { signal: controller.signal }).then(r => r.ok ? r.json() : null).then(value => {
      if (!value || typeof value !== "object") return;
      const clean: ManufacturingMedia = {};
      for (const key of keys) if (Array.isArray(value[key])) {
        const items = value[key].filter((item: unknown): item is ManufacturingPhoto => !!item && typeof item === "object" && "src" in item && typeof item.src === "string" && (/^\/(?!\/)/.test(item.src) || /^https:\/\//.test(item.src)));
        if (items.length) clean[key] = items;
      }
      setLocalMedia(clean);
    }).catch(() => {});
    return () => controller.abort();
  }, [media, manifestSrc]);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync(); query.addEventListener("change",sync);
    const syncPage = () => setPageVisible(!document.hidden);
    syncPage(); document.addEventListener("visibilitychange",syncPage);
    const observer = new IntersectionObserver(entries => setVisible(entries[0]?.isIntersecting ?? false), { threshold:.15 });
    if(root.current) observer.observe(root.current);
    return () => { query.removeEventListener("change",sync);document.removeEventListener("visibilitychange",syncPage);observer.disconnect();if(opening.current)clearTimeout(opening.current);if(closing.current)clearTimeout(closing.current); };
  }, []);
  useEffect(() => {
    if(paused || reduced || open || !visible || !pageVisible) return;
    const timer = setInterval(() => {
      if(photos.length > 1) setPhotoIndex(value => (value+1)%photos.length);
      else { setSelected(value => (value+1)%keys.length);setPhotoIndex(0); }
    },6500);
    return () => clearInterval(timer);
  }, [paused,reduced,open,visible,pageVisible,photos.length]);
  useEffect(() => { if(open && pinned) popupHeading.current?.focus({preventScroll:true}); },[open,pinned]);

  function cancelClose() { if(closing.current)clearTimeout(closing.current); }
  function close() { if(opening.current)clearTimeout(opening.current);cancelClose();setOpen(false);setPinned(false);pinnedRef.current=false;overPopup.current=false; }
  function choose(next:number) { setSelected(next);setPhotoIndex(0); }
  function show(next:number, element:HTMLElement, pin:boolean) {
    if(opening.current)clearTimeout(opening.current);cancelClose();choose(next);opener.current=element;
    if(pin) { pinnedRef.current=true;setPinned(true);setPaused(true); }
    setOpen(true);
  }
  function enter(event:PointerEvent<HTMLElement>, next:number) {
    if(event.pointerType !== "mouse" || !matchMedia("(hover:hover)").matches) return;
    overTrigger.current=true;cancelClose();const element=event.currentTarget;
    if(open) { choose(next);return; }
    if(opening.current)clearTimeout(opening.current);
    opening.current=setTimeout(()=>show(next,element,false),180);
  }
  function leave() {
    overTrigger.current=false;if(opening.current)clearTimeout(opening.current);cancelClose();
    closing.current=setTimeout(()=>{ if(!pinnedRef.current && !overPopup.current && !overTrigger.current && !popup.current?.contains(document.activeElement)) close(); },350);
  }
  const cta = cn(buttonVariants({variant:"outline"}),"group h-auto min-h-14 justify-between gap-5 whitespace-normal rounded-full border-[#d7b37b] bg-gradient-to-b from-[#842c3b] to-[#3f111f] py-1.5 pl-6 pr-1.5 font-serif text-lg font-normal text-[#fce9c6] shadow-[0_0_0_3px_#ab87562b,inset_0_1px_0_#ffebbd80,0_5px_12px_#4b20252b] hover:bg-[#752536] hover:text-[#fff3dc]");

  return <>
    <section className="bg-background py-20 md:py-28"><div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              {data.eyebrow}
            </span>

            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-primary md:text-5xl">
              {data.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-secondary md:text-base">
            {data.description}
          </p>
        </div>
{/* Full-width Manufacturing Video */}
<div className="group relative mb-16 h-[300px] overflow-hidden rounded-2xl bg-surface md:h-[480px]">

  {/* Background Video */}
  <video
    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
    autoPlay
    muted
    loop
    playsInline
    controls
    preload="auto"
    poster="/manufacturing-factory.jpg"
    aria-label="Luggage manufacturing factory production video"
  >
    <source
      src="/manufacturing-factory.mp4"
      type="video/mp4"
    />
    Your browser does not support HTML video.
  </video>

  {/* Dark Overlay */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

  {/* Video Content */}
  <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-7 md:max-w-2xl md:p-12">
    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
      {data.imageEyebrow}
    </span>

    <h3 className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-white md:text-5xl">
      {data.imageTitle}
    </h3>

    <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
      {data.imageDescription}
    </p>
  </div>

  {/* Video Label */}
  <div className="pointer-events-none absolute right-6 top-6 hidden rounded-full border border-white/30 bg-black/30 px-5 py-2 text-xs font-medium tracking-wider text-white backdrop-blur-sm md:block">
    {data.imageLabel}
  </div>

</div>



    </div></section>
    <Dialog open={open} modal={pinned} onOpenChange={next => { if(!next)close(); }}>
      <section ref={root} className="relative isolate overflow-hidden bg-[#f4ebdc] text-[#30211b]">
        <Image src="/manufacturing-atelier/background.webp" alt="" fill unoptimized sizes="100vw" className="pointer-events-none -z-10 object-cover"/>
        <div className="mx-auto max-w-[1680px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[.83fr_1.45fr] lg:gap-12">
            <div className="relative z-10">
              <p className="flex items-center gap-4 font-serif text-xs uppercase tracking-[.2em] text-[#6d4d32]">{c.eyebrow}<span className="h-px w-10 bg-[#bd9864]" aria-hidden="true"/></p>
              <h3 className="mt-7 font-serif text-[40px] font-normal leading-[1.08] tracking-tight sm:text-[50px] xl:text-[60px]">{c.title}<span className="mt-2 block italic text-[#6b2432]">{c.highlight}</span></h3>
              <p className="mt-7 max-w-md font-serif text-lg leading-8 text-[#584333]">{c.description}</p>
              <Link href="/quote?type=custom" className={cn(cta,"mt-8 max-w-full")}>{c.cta}<GoldArrow/></Link>
              <Link href="/manufacturing" className="mt-7 block w-fit rounded font-serif text-lg italic text-[#51382b] underline decoration-[#9e784c] underline-offset-8 outline-none hover:text-[#7a2e3a] focus-visible:ring-2 focus-visible:ring-[#a28253]">{c.exploreFactory}</Link>
            </div>
            <div className="relative min-w-0 pb-10 pr-4 pt-6 sm:pr-9 lg:py-8">
              <div className="absolute -right-1 -top-3 hidden h-[57%] w-[28%] rotate-[10deg] border-[7px] border-[#fff9ec] bg-[#b39773] shadow-[0_7px_18px_#4d322833] sm:block"><Photo src="/manufacturing-atelier/products/sequin.webp" alt=""/></div>
              <div className="group relative rounded-[34px] border border-[#bb965f] bg-[linear-gradient(120deg,#ecd3a2,#9d713f_20%,#f3ddaf_50%,#987044_85%,#d5b27b)] p-[5px] shadow-[0_10px_25px_#4d322830,inset_0_1px_0_#fff6dd] lg:[transform:perspective(1600px)_rotateY(-3deg)]">
                <div className="relative aspect-[1.32/1] overflow-hidden rounded-[28px] bg-[#c5b08d]"><Photo src={photo.src} alt={photo.alt ?? stage.alt} zoom/>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2d151b]/50 via-transparent to-transparent"/>
                  <span className="absolute left-5 top-5 rounded-full border border-[#dbc299] bg-[#fff5df]/85 px-5 py-2 font-serif text-base italic text-[#4f3828] backdrop-blur-sm">{stage.label}</span>
                  <Button variant="ghost" size="icon" className={cn(gold,"absolute right-5 top-5")} aria-label={paused || reduced?c.play:c.pause} aria-pressed={paused||reduced} disabled={reduced} onClick={()=>setPaused(value=>!value)}>{paused||reduced?<Play className="size-4" aria-hidden="true"/>:<Pause className="size-4" aria-hidden="true"/>}</Button>
                </div>
                <Button variant="ghost" className="absolute bottom-4 left-0 z-10 h-auto w-[86%] items-start justify-between gap-3 whitespace-normal rounded-r-[24px] rounded-l-[8px] border border-[#c8a36e]/65 bg-[#5e1727]/90 p-5 text-left text-[#fff0d3] shadow-[0_6px_18px_#210b1440] backdrop-blur-xl hover:bg-[#6e2331]/95 hover:text-[#fff7e5] sm:bottom-6 sm:w-[72%] sm:p-7" aria-haspopup="dialog" aria-expanded={open} aria-controls="manufacturing-capability-popup" onPointerEnter={event=>enter(event,selected)} onPointerLeave={leave} onClick={event=>show(selected,event.currentTarget,true)}>
                  <span><span className="block font-serif text-2xl font-normal leading-[1.1] sm:text-3xl">{stage.title}</span><span className="my-3 block h-px w-full bg-gradient-to-r from-[#e2bf87]/70 to-transparent"/><span className="block font-serif text-sm font-normal leading-6 sm:text-base">{stage.summary}</span></span><span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#e6c68e] bg-white/5"><Plus className="size-5" strokeWidth={1.1} aria-hidden="true"/></span>
                </Button>
              </div>
              <div className="group absolute -bottom-2 right-0 hidden h-[29%] w-[29%] -rotate-[6deg] overflow-hidden border-[7px] border-[#fff9ed] bg-[#c3aa83] shadow-[0_8px_18px_#34201840] transition-transform duration-500 motion-safe:hover:rotate-0 motion-safe:hover:-translate-y-2 sm:block"><Photo src="/manufacturing-atelier/production/sewing.webp" alt={c.finishingAlt} className="scale-[1.6] object-[70%_70%]"/></div>
            </div>
          </div>
          <div role="group" aria-label={c.navigation} className="mt-10 grid grid-cols-2 gap-2 border-b border-[#b59561]/60 lg:mt-12 lg:grid-cols-4 lg:gap-0">
            {c.stages.map((item,index)=>{const Icon=icons[index];return <Button key={keys[index]} variant="ghost" className={cn("group h-auto min-h-20 justify-start gap-3 whitespace-normal rounded-t-[20px] rounded-b-none border border-transparent px-4 py-4 text-left font-serif text-base font-normal transition-[background-color,color,box-shadow] motion-reduce:transition-none sm:gap-4 sm:text-xl lg:px-5",selected===index?"border-[#c29a68] bg-gradient-to-b from-[#7f2a38] to-[#43131f] text-[#f9e8c8] shadow-[inset_0_1px_0_#f5d49d66] hover:bg-[#702737] hover:text-white":"text-[#4f3626] hover:bg-[#fff8e7]/60 hover:text-[#78313c]")} aria-haspopup="dialog" aria-expanded={open && selected===index} aria-controls="manufacturing-capability-popup" onPointerEnter={event=>enter(event,index)} onPointerLeave={leave} onClick={event=>show(index,event.currentTarget,true)}><Icon className="size-7 shrink-0 sm:size-8" strokeWidth={1} aria-hidden="true"/><span>{item.label}<span aria-hidden="true" className={cn("mt-2 block h-[2px] w-12 bg-[#cfa86c] transition-[width,opacity] group-hover:w-full motion-reduce:transition-none",selected===index?"opacity-100":"opacity-0 group-hover:opacity-100")}/></span></Button>;})}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6 border-b border-[#c3a97e]/30 pb-6 lg:grid-cols-4">{proof.map(item=><p key={item.value} className="text-center font-serif text-sm text-[#4e3325] sm:text-base"><span className="mr-2 text-2xl italic text-[#762f38] sm:text-3xl">{item.value}</span>{item.label}</p>)}</div>
          <p className="mt-3 text-center text-[10px] leading-5 text-[#90795f]">{c.illustrationNote}</p>
        </div>
      </section>
      <DialogPortal>
        <DialogOverlay className={cn("bg-[#3f101d]/55 backdrop-blur-[5px]",!pinned && "pointer-events-none")}/>
        <DialogPrimitive.Popup id="manufacturing-capability-popup" ref={popup} initialFocus={pinned?popupHeading:false} finalFocus={pinned?opener:false} onPointerEnter={()=>{overPopup.current=true;cancelClose();}} onPointerLeave={()=>{overPopup.current=false;leave();}} onFocusCapture={cancelClose} onBlurCapture={()=>{if(!pinnedRef.current)leave();}} className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-[1120px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-[28px] border border-[#d0aa6e] bg-[#fcf3e3] p-5 text-[#39271d] shadow-[0_0_0_3px_#ad88534d,0_0_0_5px_#f4dcad80,0_30px_90px_#210b1755,inset_0_0_0_3px_#fff6df] outline-none transition-[opacity,scale] duration-200 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 motion-reduce:transition-none sm:p-8 lg:p-9">
          <Button variant="ghost" size="icon" className={cn(gold,"absolute right-4 top-4 z-10 size-9")} aria-label={c.close} onClick={close}><X className="size-5" strokeWidth={1.3} aria-hidden="true"/></Button>
          <p className="px-8 text-center font-serif text-[10px] uppercase tracking-[.2em] text-[#76522f] sm:text-xs">{c.popupEyebrow}</p>
          <DialogTitle ref={popupHeading} tabIndex={-1} className="mx-auto mt-4 max-w-4xl px-4 text-center font-serif text-3xl font-normal leading-tight tracking-tight outline-none sm:text-4xl lg:text-[42px]">{stage.title}</DialogTitle>
          <div role="group" aria-label={c.navigation} className="my-5 flex gap-1 overflow-x-auto border-b border-[#b6935f]/45 pb-2 sm:justify-center sm:gap-4">{c.stages.map((item,index)=><Button key={item.label} variant="ghost" className={cn("h-auto shrink-0 rounded-none border-b-2 px-3 py-2 font-serif text-base font-normal hover:bg-[#ead8b8]/30",selected===index?"border-[#ba8d51] italic text-[#7b2636]":"border-transparent text-[#59402e]")} aria-pressed={selected===index} onClick={()=>choose(index)}>{item.label}</Button>)}</div>
          <div className="grid gap-6 md:grid-cols-[.85fr_1.15fr] lg:gap-8">
            <figure><div className="relative aspect-square overflow-hidden rounded-[18px] border border-[#b78e56] bg-[#cfb994] shadow-[0_0_0_3px_#f2dfb8]"><Photo src={photo.src} alt={photo.alt??stage.alt}/></div><figcaption className="mt-3 font-serif text-sm italic text-[#795338]">{stage.caption}</figcaption></figure>
            <div><DialogDescription className="font-serif text-base leading-7 text-[#54402f]">{stage.description}</DialogDescription><dl className="mt-4 divide-y divide-[#bd9861]/35">{stage.details.map(item=><div key={item.title} className="grid gap-2 py-3 sm:grid-cols-[1fr_1.05fr] sm:gap-4"><dt className="flex items-start gap-3 font-serif text-base italic text-[#772b37]"><Check className="mt-0.5 size-5 shrink-0 rounded-full border border-[#9d7a48]/60 p-[2px]" aria-hidden="true"/>{item.title}</dt><dd className="text-xs leading-6 text-[#69513b]">{item.description}</dd></div>)}</dl><div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 rounded-2xl border border-[#c7aa7c]/35 bg-[#e8d6b9]/25 px-4 py-3">{proof.slice(0,3).map(item=><span key={item.value} className="font-serif text-xs text-[#735237]"><em className="mr-1 text-lg text-[#7b2c38]">{item.value}</em>{item.label}</span>)}</div><div className="mt-5 flex flex-wrap items-center gap-4"><Link href="/quote?type=custom" className={cn(cta,"min-h-12 gap-3 pl-5 text-base")}>{c.popupCta}<GoldArrow/></Link><Link href="/manufacturing" className="rounded font-serif text-sm italic underline underline-offset-4 outline-none hover:text-[#7c2838] focus-visible:ring-2 focus-visible:ring-[#b89663]">{c.exploreFactory}</Link></div></div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  </>;
}
