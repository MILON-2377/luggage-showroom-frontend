"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, ImageOff, Pause, Play } from "lucide-react";
import { useLanguage } from "@/src/providers";
import PencilPhotoOrbit, { type PencilOrbitControl } from "./PencilPhotoOrbit";
import { pencilPhotos } from "@/src/feature/public/home/data/pencil-photos.generated";

export default function ProductPencilShowcase() {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState(pencilPhotos[0]?.id || "");
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const [failed, setFailed] = useState<string[]>([]);
  const photos = useMemo(() => pencilPhotos.filter(photo => !failed.includes(photo.id)), [failed]);
  const index = Math.max(0, photos.findIndex(photo => photo.id === selectedId));
  const active = photos[index];
  const orbit = useRef<PencilOrbitControl>(null);
  const onFront = useCallback((photoIndex: number) => setSelectedId(photos[photoIndex]?.id || ""), [photos]);
  const pointer = useRef<number | null>(null);
  const tiltX = useMotionValue(0), tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 90, damping: 22 });
  const rotateY = useSpring(tiltY, { stiffness: 90, damping: 22 });
  const reset = () => { tiltX.set(0); tiltY.set(0); };

  function move(direction: number) { orbit.current?.step(direction); }

  useEffect(() => {
    const element = root.current;
    if (!element || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const thumbPhotos = photos.slice(Math.max(0, Math.min(index - 2, photos.length - 5)), Math.max(0, Math.min(index - 2, photos.length - 5)) + 5);
  const onImageError = useCallback((id: string) => setFailed(previous => previous.includes(id) ? previous : [...previous, id]), []);

  return (
    <div ref={root} className="relative mx-auto w-full max-w-xl" onMouseLeave={reset}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 translate-x-3 translate-y-3 rounded-t-[150px] rounded-b-3xl border border-[#b99462]/40" />
      <div className="relative overflow-hidden rounded-t-[150px] rounded-b-3xl border border-[#b99462]/60 bg-[radial-gradient(ellipse_at_45%_20%,#44352e,#171412_70%)] shadow-[0_30px_65px_-25px_#503a3155]">
        <div className="pointer-events-none absolute inset-x-7 top-12 z-20 flex items-center justify-between gap-3 text-[8px] uppercase tracking-[.17em] text-[#c7ab83] sm:inset-x-9 sm:text-[9px]">
          <span>{isZh ? "文具盒精选" : "THE PENCIL BOX COLLECTION"}</span><span>{isZh ? "实物产品照片" : "ACTUAL PRODUCT PHOTOS"}</span>
        </div>
        <div className="relative h-[330px] touch-pan-y [perspective:1100px] sm:h-[430px]"
          onPointerMove={event => {
            if (reduced || event.pointerType !== "mouse") return;
            const rect = event.currentTarget.getBoundingClientRect();
            tiltY.set(((event.clientX - rect.left) / rect.width - .5) * 18);
            tiltX.set(-((event.clientY - rect.top) / rect.height - .5) * 10);
          }}
          onPointerLeave={reset}
          onPointerDown={event => { pointer.current = event.clientX; }}
          onPointerUp={event => {
            if (pointer.current !== null && Math.abs(event.clientX - pointer.current) > 40) move(event.clientX < pointer.current ? 1 : -1);
            pointer.current = null;
          }} onPointerCancel={() => { pointer.current = null; reset(); }}>
          <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY }}>
            <div aria-hidden="true" className="absolute bottom-[13%] left-[12%] h-[22%] w-[76%] rounded-[50%] border border-[#e1c396]/80 bg-[linear-gradient(165deg,#b89d78,#4b3b2b_60%,#a78d66)] shadow-[0_9px_0_#584330,0_11px_0_#d0ae7a55,0_22px_30px_#0008] [transform:rotateX(58deg)_translateZ(-35px)]" />
            <div aria-hidden="true" className="absolute bottom-[20%] left-[27%] h-6 w-[46%] rounded-[50%] bg-black/65 blur-xl" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] top-[25%] h-[45%] rounded-[50%] border border-[#c6a674]/25 [transform:rotateX(65deg)_rotateZ(-12deg)]" />

            {photos.length ? <PencilPhotoOrbit ref={orbit} photos={photos} running={playing && !reduced && visible} reducedMotion={Boolean(reduced)} isZh={isZh} onFront={onFront} onImageError={onImageError} /> : <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#d3b88f]"><ImageOff className="size-9" /><p className="text-xs">{isZh ? "暂无可用的文具盒照片" : "No pencil-box photos available"}</p></div>}

          </motion.div>
        </div>

        <div className="relative border-t border-[#d1b892]/20 bg-[#171412]/75 px-5 pb-6 pt-5 text-[#fff1dc] backdrop-blur-md sm:px-7">
          <div className="flex items-center justify-between gap-4"><p className="font-serif text-2xl">{isZh ? "文具盒，每一款都独特。" : "Pencil boxes. Full of character."}</p><span className="text-[10px] text-[#c7ab83] tabular-nums">{photos.length ? index + 1 : 0} / {photos.length}</span></div>
          <p className="mt-2 text-[11px] leading-5 text-[#d1b892]">{isZh ? "文具盒沿环形轨道旋转，每款到达正前方后停留三秒。" : "Around the circle, then three seconds in the spotlight. Every pencil box takes its turn."}</p>
          <div className="mt-5 grid grid-cols-5 gap-2" role="group" aria-label={isZh ? "选择文具盒照片" : "Choose pencil-box photo"}>
            {thumbPhotos.map(photo => <button key={photo.id} type="button" aria-label={isZh ? `选择文具盒 ${photos.indexOf(photo) + 1}` : `Show pencil box ${photos.indexOf(photo) + 1}`} aria-pressed={active?.id === photo.id} onClick={() => orbit.current?.select(photos.indexOf(photo))} className={`aspect-square overflow-hidden rounded-xl border bg-[#d7c19f]/10 p-1.5 transition hover:bg-[#d7c19f]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ddc39c] ${active?.id === photo.id ? "border-[#dfbd81] shadow-[inset_0_0_12px_#dbb87a22]" : "border-[#d1b892]/20 opacity-60"}`}><img src={photo.src} alt="" className="h-full w-full object-contain" draggable={false} onError={() => onImageError(photo.id)} /></button>)}
          </div>
          <div className="mt-5 flex items-center gap-2 border-t border-[#d1b892]/20 pt-4 [&_button]:grid [&_button]:size-10 [&_button]:place-items-center [&_button]:rounded-full [&_button]:border [&_button]:border-[#d1b892]/40 [&_button]:text-[#e7d0ac] [&_button]:transition [&_button]:hover:bg-[#d1b892]/15 [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-[#ddc39c] [&_button]:disabled:opacity-30">
            <button type="button" onClick={() => move(-1)} disabled={photos.length < 2} aria-label={isZh ? "上一款文具盒" : "Previous pencil box"}><ArrowLeft className="size-4" /></button>
            <button type="button" onClick={() => move(1)} disabled={photos.length < 2} aria-label={isZh ? "下一款文具盒" : "Next pencil box"}><ArrowRight className="size-4" /></button>
            <button type="button" disabled={Boolean(reduced) || photos.length < 2} aria-label={playing && !reduced ? (isZh ? "暂停自动切换" : "Pause slideshow") : (isZh ? "开始自动切换" : "Play slideshow")} aria-pressed={playing && !reduced} onClick={() => setPlaying(previous => !previous)}>{playing && !reduced ? <Pause className="size-4" /> : <Play className="size-4" />}</button>
            <span className="ml-auto text-[9px] uppercase tracking-[.15em] text-[#c7ab83]">{isZh ? "悬浮 · 立体 · 实物" : "FLOAT · DEPTH · REAL PRODUCTS"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}


