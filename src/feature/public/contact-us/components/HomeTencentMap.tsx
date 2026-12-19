"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, MapPin } from "lucide-react";
import { useLanguage } from "@/src/providers";

const locations = [
  { name: "江西省飞洋箱包有限公司", region: "上饶市", en: "Yushan, Jiangxi", zh: "江西玉山", address: "江西省上饶市玉山县南山乡港口村叶家", label: "Factory area", labelZh: "工厂所在区域" },
  { name: "东阳市飞洋箱包厂", region: "东阳市", en: "Dongyang, Zhejiang", zh: "浙江东阳", address: "浙江省金华市东阳市白云街道莲花山社区珊瑚路1号", label: "Listed address", labelZh: "登记地址" },
];

export default function HomeTencentMap() {
  const { t, locale } = useLanguage();
  const zh = locale === "zh";
  const [notice, setNotice] = useState({ name: "", message: "" });

  async function copyAddress(name: string, address: string) {
    try {
      await navigator.clipboard.writeText(address);
      setNotice({ name, message: zh ? "已复制地址" : "Address copied" });
    } catch {
      setNotice({ name, message: zh ? "请选中上方地址复制" : "Select the address above to copy it." });
    }
  }

  return (
    <section className="my-12 scroll-mt-24 sm:my-16" aria-labelledby="map-heading" id="factory-locations">
      <span className="text-xs uppercase tracking-[.2em] text-[#855331]">
        {zh ? "腾讯地图" : "Tencent Maps"}
      </span>
      <h2 id="map-heading" className="my-3 font-serif text-3xl tracking-tight sm:text-4xl">
        {t.contactUs.map.title}
      </h2>
      <p className="mb-6 text-sm leading-6 text-[#665446]">
        {zh ? "在腾讯地图中搜索下方地址。具体入口请提前确认。" : "Search the addresses below in Tencent Maps."}{" "}
        <a className="underline underline-offset-4" href="#general-enquiry">
          {zh ? "到访前请联系我们确认路线" : "Ask us for directions before visiting"}
        </a>
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {locations.map(place => {
          const query = new URLSearchParams({ keyword: place.address, region: place.region });
          return (
            <article key={place.name} className="rounded-2xl border border-[#d6bb94] bg-gradient-to-br from-[#fffaf2] to-[#f6e8d5] p-5 text-[#531426] shadow-sm sm:p-7">
              <h3 className="flex items-center gap-3 font-serif text-2xl">
                <MapPin aria-hidden className="size-6 text-[#946735]" />{place[locale]}
              </h3>
              <p lang="zh" className="mt-3 select-all text-base text-[#422d25]">{place.name}</p>
              <div className="mt-4"><span className="text-xs text-[#755334]">{zh ? place.labelZh : place.label}</span><p lang="zh" className="mt-1 select-all text-sm leading-6 text-[#422d25]">{place.address}</p></div>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#dbc7ab] pt-4 text-sm">
                <a href={"https://apis.map.qq.com/uri/v1/search?" + query.toString()}
                  target="_blank" rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#66162a] px-5 py-3 text-white hover:bg-[#861b35]">
                  {zh ? "在腾讯地图搜索" : "Search Tencent Maps"}
                  <ArrowUpRight aria-hidden size={17} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                <button type="button" className="inline-flex cursor-pointer items-center gap-2 py-3 hover:underline"
                  onClick={() => copyAddress(place.name, place.address)}>
                  <Copy aria-hidden size={15} />{zh ? "复制地址" : "Copy address"}
                </button>
              </div>
              <span role="status" className="text-sm">{notice.name === place.name && notice.message}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
