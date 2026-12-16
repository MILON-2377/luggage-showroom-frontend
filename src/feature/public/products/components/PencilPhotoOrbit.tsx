"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

export type PencilOrbitControl = { step: (direction: number) => void; select: (index: number) => void };

const TURN = Math.PI * 2;
const FRONT_HOLD_SECONDS = 3;
const TRAVEL_SECONDS = 1.6;
/** A bounded ring of photo layers; every original photo enters at the back. */
const PencilPhotoOrbit = forwardRef<PencilOrbitControl, {
  photos: readonly { id: string; src: string }[];
  running: boolean;
  reducedMotion: boolean;
  isZh: boolean;
  onFront: (index: number) => void;
  onImageError: (id: string) => void;
}>(function PencilPhotoOrbit({ photos, running, reducedMotion, isZh, onFront, onImageError }, ref) {
  const count = Math.min(7, photos.length);
  const [slots, setSlots] = useState<number[]>(() => Array.from({ length: count }, (_, i) => i));
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const phase = useRef(0);
  const turnTo = useRef<number | null>(null);
  const manual = useRef(false);
  const hold = useRef(FRONT_HOLD_SECONDS);
  const travel = useRef<{ target: number; from: number; elapsed: number } | null>(null);
  const slotData = useRef(slots);
  const runningRef = useRef(running);
  runningRef.current = running;

  useImperativeHandle(ref, () => ({
    step(direction) {
      if (count < 2) return;
      const gap = TURN / count;
      const target = Math.round(phase.current / gap) * gap - direction * gap;
      hold.current = FRONT_HOLD_SECONDS; travel.current = null;
      if (reducedMotion) { phase.current = target; turnTo.current = null; }
      else { turnTo.current = target; manual.current = true; }
    },
    select(index) {
      if (!count) return;
      phase.current = Math.round(phase.current / (TURN / count)) * (TURN / count);
      turnTo.current = null; travel.current = null; manual.current = false; hold.current = FRONT_HOLD_SECONDS;
      let front = 0;
      for (let i = 1; i < count; i++) if (Math.cos(phase.current + i * TURN / count) > Math.cos(phase.current + front * TURN / count)) front = i;
      const current = slotData.current;
      const existing = current.indexOf(index);
      const next = [...current];
      if (existing >= 0) [next[front], next[existing]] = [next[existing], next[front]];
      else next[front] = index;
      slotData.current = next; setSlots(next); onFront(index);
    },
  }), [count, onFront, reducedMotion]);

  useEffect(() => {
    const gap = TURN / Math.max(1, count);
    const initial = Array.from({ length: count }, (_, i) => i);
    slotData.current = initial; setSlots(initial);
    phase.current = 0; turnTo.current = null; travel.current = null; manual.current = false; hold.current = FRONT_HOLD_SECONDS;
    let nextPhoto = count, lastFront = -1, lastPhoto = -1;
    const cycles = initial.map((_, i) => Math.floor((i * gap - Math.PI) / TURN));
    let width = root.current?.clientWidth || 400;
    const observer = new ResizeObserver(entries => { width = entries[0].contentRect.width; });
    if (root.current) observer.observe(root.current);
    let frame = 0, previous = 0;
    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min((time - previous) / 1000, .1); previous = time;
      if (document.hidden || !count) return;
      if (turnTo.current !== null && (runningRef.current || manual.current)) {
        if (!travel.current || travel.current.target !== turnTo.current) travel.current = { target: turnTo.current, from: phase.current, elapsed: 0 };
        travel.current.elapsed += dt;
        const progress = Math.min(1, travel.current.elapsed / TRAVEL_SECONDS);
        const eased = progress * progress * (3 - 2 * progress);
        phase.current = travel.current.from + (travel.current.target - travel.current.from) * eased;
        if (progress === 1) {
          phase.current = turnTo.current; turnTo.current = null; travel.current = null;
          manual.current = false; hold.current = FRONT_HOLD_SECONDS;
        }
      } else if (runningRef.current && count > 1 && turnTo.current === null) {
        hold.current -= dt;
        if (hold.current <= 0) { turnTo.current = Math.round(phase.current / gap) * gap - gap; manual.current = false; }
      }
      if (root.current) root.current.dataset.orbitState = !runningRef.current && !manual.current ? "paused" : turnTo.current === null ? "holding" : "moving";
      let front = 0, frontDepth = -2;
      let updated: number[] | null = null;
      for (let i = 0; i < count; i++) {
        const angle = phase.current + i * gap;
        const depth = Math.cos(angle), x = Math.sin(angle) * width * .305, y = depth * 48;
        const node = nodes.current[i];
        if (node) {
          node.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,0) scale(${.54 + (depth + 1) * .225}) rotateY(${-Math.sin(angle) * 14}deg)`;
          node.style.opacity = String(.42 + (depth + 1) * .29);
          node.style.zIndex = String(Math.round((depth + 1) * 40) + 1);
          node.dataset.orbitAngle = String(angle);
        }
        if (depth > frontDepth) { frontDepth = depth; front = i; }
        const cycle = Math.floor((angle - Math.PI) / TURN);
        if (cycle !== cycles[i]) {
          cycles[i] = cycle;
          if (photos.length > count && runningRef.current && !manual.current) {
            updated ||= [...slotData.current];
            let candidate = nextPhoto++ % photos.length;
            while (updated.includes(candidate)) candidate = nextPhoto++ % photos.length;
            updated[i] = candidate;
          }
        }
      }
      if (updated) { slotData.current = updated; setSlots(updated); }
      const photo = slotData.current[front];
      if (root.current) root.current.dataset.frontSlot = String(front);
      if (front !== lastFront || photo !== lastPhoto) { lastFront = front; lastPhoto = photo; onFront(photo); }
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [count, photos, onFront]);

  return <div ref={root} className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]" data-pencil-orbit="true">
    {slots.map((photoIndex, slot) => {
      const photo = photos[photoIndex];
      if (!photo) return null;
      return <div key={slot} ref={element => { nodes.current[slot] = element; }} data-orbit-slot={slot} data-photo-index={photoIndex} className="absolute left-1/2 top-[44%] h-[51%] w-[48%] [transform-style:preserve-3d] [will-change:transform,opacity]">
        <img src={photo.src} alt={isZh ? `您的文具盒实物照片 ${photoIndex + 1}` : `Your original pencil-box product photo ${photoIndex + 1}`} draggable={false} onError={() => onImageError(photo.id)} className="h-full w-full object-contain drop-shadow-[0_18px_11px_#0009]" />
      </div>;
    })}
  </div>;
});

export default PencilPhotoOrbit;
