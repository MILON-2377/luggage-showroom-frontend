"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Dialog as Primitive } from "@base-ui/react/dialog";
import { ZoomIn, ZoomOut, RotateCcw, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription } from "@/src/components/ui/dialog";
import { useLanguage } from "@/src/providers";

export interface PhotoPreviewHandle {
  show: (src: string, name: string, trigger: HTMLElement, pin?: boolean) => void;
  leave: () => void;
}
const controls = "size-10 rounded-full border border-[#c5a16d]/60 bg-[#fff7e5] text-[#68472d] shadow-[0_2px_0_#b79869] hover:bg-[#ecdbbc] hover:text-[#4d3020] disabled:opacity-40";
const clamp = (value: number, max: number) => Math.max(-max, Math.min(max, value));

export const CustomizationPhotoPreview = forwardRef<PhotoPreviewHandle, { onOpenChange: (open: boolean) => void }>(function CustomizationPhotoPreview({ onOpenChange }, ref) {
  const { t } = useLanguage();
  const c = t.customization.motion.photoPreview;
  const [photo, setPhoto] = useState<{src:string;name:string}|null>(null);
  const [pinned,setPinned] = useState(false);
  const [zoom,setZoom] = useState(1);
  const [pan,setPan] = useState({x:0,y:0});
  const [failed,setFailed] = useState(false);
  const [dragging,setDragging] = useState(false);
  const popup = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement|null>(null);
  const pin = useRef(false);
  const inside = useRef(false);
  const showTimer = useRef<ReturnType<typeof setTimeout>|null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>|null>(null);
  const drag = useRef<{x:number;y:number;startX:number;startY:number}|null>(null);

  function clearTimers() { if(showTimer.current)clearTimeout(showTimer.current);if(closeTimer.current)clearTimeout(closeTimer.current); }
  function close() {clearTimers();setPhoto(null);pin.current=false;inside.current=false;setDragging(false);drag.current=null;onOpenChange(false);}
  function changeZoom(value:number) {setZoom(Math.max(1,Math.min(4,Math.round(value*100)/100)));setPan({x:0,y:0});}
  function leave() {
    if(showTimer.current)clearTimeout(showTimer.current);if(closeTimer.current)clearTimeout(closeTimer.current);
    closeTimer.current=setTimeout(()=>{if(!pin.current && !inside.current && !popup.current?.contains(document.activeElement))close();},350);
  }
  useImperativeHandle(ref,()=>({
    show(src,name,element,sticky=false) {
      clearTimers();
      if(!sticky && !matchMedia("(hover:hover) and (pointer:fine)").matches)return;
      const display=()=>{trigger.current=element;setPhoto({src,name});setZoom(1);setPan({x:0,y:0});setFailed(false);pin.current=sticky;setPinned(sticky);onOpenChange(true);};
      if(sticky)display();else showTimer.current=setTimeout(display,220);
    },leave,
  }));
  useEffect(()=>()=>clearTimers(),[]);
  useEffect(()=>{if(photo&&pinned)closeButton.current?.focus({preventScroll:true});},[photo,pinned]);
  useEffect(()=>{
    const el=viewport.current;if(!el||!photo)return;
    const wheel=(event:WheelEvent)=>{event.preventDefault();changeZoom(zoom+(event.deltaY<0?.2:-.2));};
    el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);
  },[photo,zoom]);
  function move(event:PointerEvent<HTMLDivElement>) {
    if(!drag.current||!viewport.current)return;
    const limitX=viewport.current.clientWidth*(zoom-1)/2,limitY=viewport.current.clientHeight*(zoom-1)/2;
    setPan({x:clamp(drag.current.startX+event.clientX-drag.current.x,limitX),y:clamp(drag.current.startY+event.clientY-drag.current.y,limitY)});
  }
  function stop(event:PointerEvent<HTMLDivElement>) {drag.current=null;setDragging(false);if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}
  return <Dialog open={!!photo} modal={pinned} onOpenChange={value=>{if(!value)close();}}>
    <DialogPortal><DialogOverlay className={`bg-[#32121e]/60 backdrop-blur-md ${pinned?'':'pointer-events-none'}`}/>
      <Primitive.Popup ref={popup} initialFocus={pinned?closeButton:false} finalFocus={pinned?trigger:false} onPointerEnter={()=>{inside.current=true;clearTimers();}} onPointerLeave={()=>{inside.current=false;leave();}} onFocusCapture={clearTimers} onBlurCapture={()=>{if(!pin.current)leave();}} className="fixed left-1/2 top-1/2 z-50 flex max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[26px] border border-[#d5b27b] bg-[#fff6e7] p-3 text-[#503727] shadow-[0_0_0_3px_#b18b5440,inset_0_1px_0_white,0_30px_90px_#190a1466] outline-none transition-[opacity,scale] duration-200 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 motion-reduce:transition-none sm:p-5">
        <div className="flex items-center justify-between gap-3 px-2 pb-3"><div className="min-w-0"><DialogTitle className="truncate font-serif text-lg font-normal text-[#682b37] sm:text-2xl">{photo?.name??c.title}</DialogTitle><DialogDescription className="mt-1 text-[11px] leading-5 text-[#877054]">{c.instructions}</DialogDescription></div><Button ref={closeButton} variant="ghost" size="icon" className={controls} aria-label={c.close} onClick={close}><X className="size-4" aria-hidden="true"/></Button></div>
        <div ref={viewport} role="region" aria-label={c.title} tabIndex={0} onPointerDown={event=>{if(zoom<=1||event.button!==0)return;drag.current={x:event.clientX,y:event.clientY,startX:pan.x,startY:pan.y};setDragging(true);event.currentTarget.setPointerCapture(event.pointerId);}} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={()=>{drag.current=null;setDragging(false);}} onKeyDown={event=>{if(event.key==='+'||event.key==='='){event.preventDefault();changeZoom(zoom+.25);}else if(event.key==='-'){event.preventDefault();changeZoom(zoom-.25);}else if(event.key==='0'){event.preventDefault();changeZoom(1);}}} className={`relative h-[55dvh] min-h-[240px] touch-none overflow-hidden rounded-[18px] border border-[#cbb18a]/40 bg-[repeating-conic-gradient(#f1e8d9_0%_25%,#fff8eb_0%_50%)] bg-[length:24px_24px] outline-none focus-visible:ring-2 focus-visible:ring-[#9a6c49] sm:h-[65dvh] ${zoom>1?(dragging?'cursor-grabbing':'cursor-grab'):'cursor-zoom-in'}`}>
          {photo&&!failed?<div className="pointer-events-none absolute inset-0 select-none" style={{transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`,transformOrigin:'center'}}><Image src={photo.src} alt={photo.name} fill unoptimized draggable={false} sizes="(min-width:1024px) 1000px,95vw" onError={()=>setFailed(true)} className="object-contain p-6"/></div>:<p role="status" className="absolute inset-0 flex items-center justify-center p-6 text-sm">{c.failed}</p>}
        </div>
        <div className="flex items-center justify-center gap-3 pt-4"><Button variant="ghost" size="icon" className={controls} aria-label={c.zoomOut} disabled={zoom<=1||failed} onClick={()=>changeZoom(zoom-.25)}><ZoomOut className="size-4" aria-hidden="true"/></Button><output aria-live="polite" className="w-16 text-center text-sm tabular-nums text-[#6b2835]">{Math.round(zoom*100)}%</output><Button variant="ghost" size="icon" className={controls} aria-label={c.zoomIn} disabled={zoom>=4||failed} onClick={()=>changeZoom(zoom+.25)}><ZoomIn className="size-4" aria-hidden="true"/></Button><Button variant="ghost" size="icon" className={controls} aria-label={c.reset} onClick={()=>changeZoom(1)}><RotateCcw className="size-4" aria-hidden="true"/></Button></div>
      </Primitive.Popup>
    </DialogPortal>
  </Dialog>;
});
