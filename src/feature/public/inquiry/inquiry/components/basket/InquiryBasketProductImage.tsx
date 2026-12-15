"use client";

import { useEffect, useState } from "react";
import { ImageIcon, Loader2 } from "lucide-react";
import { getInquiryProductPhoto } from "../presentation/inquiryProductMedia";

export default function InquiryBasketProductImage({ productId, name }: {
  productId: string | null; name: string;
}) {
  const [photo, setPhoto] = useState<{ id: string; url: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const src = photo?.id === productId ? photo.url : null;
  useEffect(() => {
    let active = true;
    if (!productId) { setLoading(false); return; }
    setLoading(true);
    getInquiryProductPhoto(productId).then(url => {
      if (!active) return;
      setPhoto(url ? { id: productId, url } : null);
      setLoading(false);
    });
    return () => { active = false; };
  }, [productId]);

  return (
    <div className="relative flex aspect-[4/5] w-[84px] shrink-0 items-center justify-center overflow-hidden rounded-t-[60px] rounded-b-md border border-[#d1b18a] bg-[radial-gradient(ellipse_at_40%_20%,#fffaf1,#e8d5bb)] p-2.5 sm:w-[112px]">
      <div aria-hidden="true" className="absolute inset-1 rounded-t-[55px] rounded-b-sm border border-white/60" />
      <div aria-hidden="true" className="absolute bottom-2.5 h-2 w-3/4 rounded-[50%] bg-[#715438]/15 blur-sm" />
      {src ? <img src={src} alt={name} onError={() => setPhoto(null)} className="relative max-h-full w-full object-contain drop-shadow-[0_6px_5px_#50382122] transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none" /> : loading ? <Loader2 className="size-5 animate-spin text-[#aa8554] motion-reduce:animate-none" aria-hidden="true" /> : <ImageIcon className="size-7 text-[#aa8554]" strokeWidth={1} aria-hidden="true" />}
    </div>
  );
}
