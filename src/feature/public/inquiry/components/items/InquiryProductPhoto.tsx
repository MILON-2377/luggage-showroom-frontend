"use client";

import { useEffect, useRef, useState } from "react";
import { ImageIcon, Loader2, Search, X, ZoomIn, ZoomOut } from "lucide-react";
import { getPublicProduct } from "@/src/feature/public/products/api/product.api";
import { useLanguage } from "@/src/providers";

// Presentation-only lookup. No image fields are added to the basket or payload.
const photos = new Map<string, Promise<string | null>>();
function productPhoto(id: string) {
  let photo = photos.get(id);
  if (!photo) {
    photo = getPublicProduct(id).then((product) => {
      const sorted = [...product.media].sort((a, b) => a.display_order - b.display_order);
      return (sorted.find((media) => media.media_role === "primary") || sorted[0])?.url || null;
    }).catch(() => { photos.delete(id); return null; });
    photos.set(id, photo);
  }
  return photo;
}

export default function InquiryProductPhoto({ productId, productName, isCustom }: {
  productId: string | null; productName: string; isCustom: boolean;
}) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const [photo, setPhoto] = useState<{id: string; url: string} | null>(null);
  const [loading, setLoading] = useState(false);
  const [zoom, setZoom] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const url = photo?.id === productId ? photo.url : null;
  useEffect(() => {
    let active = true;
    if (!productId || isCustom) { setLoading(false); return; }
    setLoading(true);
    productPhoto(productId).then((src) => {
      if (!active) return;
      setPhoto(src ? {id: productId, url: src} : null);
      setLoading(false);
    });
    return () => { active = false; };
  }, [productId, isCustom]);

  return <>
    <div className="relative flex aspect-[1/1.05] items-center justify-center overflow-hidden rounded-t-[180px] border-b border-[#d6c1a6] bg-[radial-gradient(ellipse_at_50%_20%,#fffaf1,#e8d9c7)] p-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-t-[170px] border border-white/65" />
      <div aria-hidden="true" className="absolute bottom-8 h-5 w-2/3 rounded-[50%] bg-[#715438]/15 blur-lg" />
      {url ? <img src={url} alt={productName} loading="lazy" onError={() => setPhoto(null)} className="relative max-h-full w-full object-contain drop-shadow-[0_14px_12px_#50382122] transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" /> : <div className="relative flex flex-col items-center gap-3 text-center text-[#8e7155]">
        {loading ? <Loader2 className="size-9 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <ImageIcon className="size-12" strokeWidth={1} aria-hidden="true" />}
        <span className="max-w-[180px] text-xs leading-5">{loading ? (isZh ? "正在加载产品图片" : "Loading product photo") : isCustom ? (isZh ? "您的定制款式" : "Your custom creation") : (isZh ? "暂无产品图片" : "Product photo unavailable")}</span>
      </div>}
      {url && <button type="button" aria-label={isZh ? `放大 ${productName}` : `Enlarge ${productName}`} onClick={() => {setZoom(1); dialog.current?.showModal();}} className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full border border-[#c7a77e] bg-[#fff9ed]/90 text-[#6b2830] shadow-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7a1325]"><Search className="size-5" aria-hidden="true" /></button>}
    </div>
    <dialog ref={dialog} aria-label={productName} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(94vw,1000px)] overflow-hidden rounded-3xl border border-[#c49d68] bg-[#fff9ee] p-0 text-[#4c211b] shadow-2xl backdrop:bg-[#321015]/75 backdrop:backdrop-blur-md" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="flex items-center justify-between gap-3 border-b border-[#d6c1a6] px-5 py-4"><h2 className="font-serif text-xl">{productName}</h2><button type="button" onClick={() => dialog.current?.close()} aria-label={isZh ? "关闭预览" : "Close preview"} className="rounded-full border border-[#c49d68] p-2"><X className="size-5" /></button></div>
      <div className="h-[62dvh] overflow-auto p-5">{url && <img src={url} alt={productName} className="mx-auto max-w-none object-contain" style={{width: `${zoom * 100}%`, height: `${zoom * 100}%`}} />}</div>
      <div className="flex items-center justify-center gap-5 border-t border-[#d6c1a6] p-4"><button type="button" disabled={zoom <= 1} aria-label={isZh ? "缩小" : "Zoom out"} onClick={() => setZoom(v => Math.max(1, v - 0.25))} className="rounded-full border border-[#c49d68] p-2 disabled:opacity-30"><ZoomOut className="size-5" /></button><span className="text-sm tabular-nums">{Math.round(zoom * 100)}%</span><button type="button" disabled={zoom >= 3} aria-label={isZh ? "放大" : "Zoom in"} onClick={() => setZoom(v => Math.min(3, v + 0.25))} className="rounded-full border border-[#c49d68] p-2 disabled:opacity-30"><ZoomIn className="size-5" /></button></div>
    </dialog>
  </>;
}
