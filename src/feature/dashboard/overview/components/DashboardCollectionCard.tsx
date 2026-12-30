"use client";

import { useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";

import type { DashboardProductCard } from "../types/dashboard-overview.types";

export function ActionMedallion({ small = false }: { small?: boolean }) {
  return (
    <span aria-hidden="true" className={`relative inline-flex shrink-0 items-center justify-center rounded-full border border-[#fae3b4] bg-[conic-gradient(from_35deg,#c89b5c,#fff0c7,#c69a5d,#f0d096,#a7773e,#f7dcaa,#c89b5c)] p-[3px] shadow-[0_3px_0_#745032,0_5px_12px_#00000066,inset_0_1px_0_#fff7e5] transition-[box-shadow,transform] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_4px_0_#745032,0_0_22px_#d5ae6540] motion-reduce:transform-none motion-reduce:transition-none ${small ? "size-9" : "size-11"}`}>
      <span className="relative flex size-full items-center justify-center overflow-hidden rounded-full border border-[#a47a43] bg-gradient-to-br from-[#f9e4b8] via-[#dcc08b] to-[#b48b51] text-[#4b2b20] shadow-[inset_0_1px_2px_#fff7e5,inset_0_-1px_2px_#8c613c66]">
        <ArrowUpRight className="absolute size-[18px] transition-transform duration-300 group-hover:-translate-y-7 group-hover:translate-x-7 motion-reduce:transition-none" strokeWidth={1.5}/>
        <ArrowUpRight className="absolute size-[18px] -translate-x-7 translate-y-7 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none" strokeWidth={1.5}/>
      </span>
    </span>
  );
}

function trackCard(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--rx", `${(0.5 - (event.clientY - rect.top) / rect.height) * 4}deg`);
  event.currentTarget.style.setProperty("--ry", `${((event.clientX - rect.left) / rect.width - 0.5) * 5}deg`);
}
function resetCard(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}

export function DashboardCollectionCard({ item, caption, manage, active }: {
  item: DashboardProductCard; caption: string; manage: string; active: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <Link href={item.href} onPointerMove={trackCard} onPointerLeave={resetCard} className={`group relative isolate flex min-w-0 flex-col rounded-t-[160px] rounded-b-[26px] border p-[5px] text-[#f2e4cd] outline-none [transform:perspective(1100px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#f1d39e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#211b19] motion-reduce:transform-none motion-reduce:transition-none ${active ? "border-[#eac78c] bg-[linear-gradient(120deg,#fff0b930,#8b553b50_15%,#d7ab6560_50%,#40251f_80%,#f8d9a666)] shadow-[3px_5px_0_#695037,0_10px_28px_#00000060,inset_0_1px_0_#fff2cc]" : "border-[#b69a70]/70 bg-gradient-to-br from-[#eacb9326] via-[#6d574126] to-[#b2915c40] shadow-[3px_5px_0_#3b3129,0_10px_28px_#00000050,inset_0_1px_0_#fff0cb66] hover:border-[#e8c281] hover:shadow-[3px_6px_0_#6a5034,0_20px_32px_#00000070]"}`}>
      <div className="relative isolate aspect-[.90/1] overflow-hidden rounded-t-[154px] rounded-b-[14px] border border-[#c6a576]/50 bg-[#30251c] shadow-[inset_0_1px_0_#fff0ca]">
        <Image src="/alcove.webp" alt="" fill unoptimized sizes="(min-width:1280px) 25vw,(min-width:640px) 50vw,100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-1 rounded-t-[149px] rounded-b-[10px] border border-[#fff0c7]/20 shadow-[inset_0_2px_0_#ffe5b966]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#140d0700] via-transparent to-[#20140c33]"/>
        {failed ? <div className="absolute inset-x-5 bottom-1/3 flex justify-center"><Layers3 className="size-10 text-[#d0b07a]" aria-hidden="true" /></div> : <div className="absolute inset-x-[7%] bottom-[17%] top-[13%] transition-transform duration-500 group-hover:-translate-y-3 group-hover:scale-[1.04] group-focus-visible:-translate-y-2 motion-reduce:transform-none motion-reduce:transition-none"><Image key={item.src} src={item.src} alt="" fill unoptimized sizes="(min-width:1280px) 250px,(min-width:640px) 40vw,80vw" onError={() => setFailed(true)} className="object-contain drop-shadow-[0_12px_7px_#00000080]" /></div>}
        <span aria-hidden="true" className="absolute left-1/2 top-5 h-[3px] w-10 -translate-x-1/2 rounded-full bg-[#fff5d4] shadow-[0_0_16px_6px_#ffd38740]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#ffe7b7]/20 to-transparent transition-[left] duration-700 group-hover:left-[150%] motion-reduce:hidden" />
      </div>
      <div className={`relative flex flex-1 flex-col rounded-b-[21px] px-4 pb-4 pt-5 ${active ? "bg-[radial-gradient(ellipse_at_0%_0%,#793940_0%,#42202a_70%,#2c1a22_100%)]" : "bg-[linear-gradient(145deg,#332c27,#211e1c)]"}`}>
        <p className="text-[9px] uppercase break-all tracking-[.16em] text-[#c8ad88]">{caption}{item.reference ? ` · ${item.reference}` : ""}</p>
        <h3 className="mt-2 min-h-[60px] break-words font-serif text-[27px] leading-[1.12] tracking-tight">{item.title}</h3>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#d7b77e]/25 pt-4">
          <span className="font-serif text-base italic text-[#ead6b6]">{manage}</span><ActionMedallion/>
        </div>
      </div>
    </Link>
  );
}
