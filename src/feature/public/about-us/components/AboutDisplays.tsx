"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, Pause, Play } from "lucide-react";
import { studio } from "../../oem-odm/components/renderModel";
import type en from "@/src/providers/dictionaries/en";

export function ProductStudy({
  products,
  copy,
  rotation,
}: {
  products: string[];
  copy: typeof en.aboutUs;
  rotation: typeof en.oemOdm.hero;
}) {
  const c = copy.profile;
  return (
    <section
      className="ap-split"
      id="products"
      data-chapter={copy.introduction.productsTitle}
    >
      <div
        className="ap-view"
        ref={studio}
        data-model="explorer"
        data-color="#cc511a"
      >
        <b aria-hidden="true">360°</b>
        <canvas
          width={560}
          height={560}
          tabIndex={0}
          aria-label={c.sample + " · " + c.inspect}
        />
        <div>
          <span>
            {c.sample}
            <small>{c.inspect}</small>
          </span>
          <button
            type="button"
            data-rotation=""
            data-play={rotation.play}
            data-pause={rotation.pause}
            aria-label={rotation.pause}
          >
            <Pause size={18} />
            <Play size={18} />
          </button>
        </div>
      </div>
      <div>
        <div className="ap-label">{copy.introduction.productsTitle}</div>
        <h2>{copy.introduction.productFamilies}</h2>
        <p>{c.guide}</p>
        <ul>
          {products.map((product) => (
            <li key={product}>{product}</li>
          ))}
        </ul>
        <Link className="ap-link" href="/products">
          {c.products}
          <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

function follow(menu: HTMLDetailsElement | null) {
  if (!menu) return;
  const page = menu.parentElement!;
  const sections = Array.from(
    page.querySelectorAll<HTMLElement>(":scope > section[data-chapter]"),
  );
  const nav = menu.querySelector("nav")!;
  const current = menu.querySelector("strong")!;
  const counter = menu.querySelector("i")!;
  const links = sections.map((section, i) => {
    const link = document.createElement("a");
    link.href = "#" + section.id;
    link.textContent =
      String(i + 1).padStart(2, "0") + "   " + section.dataset.chapter;
    link.onclick = () => {
      menu.open = false;
    };
    nav.append(link);
    return link;
  });
  let frame = 0,
    active = -1;
  function update() {
    frame = 0;
    const line = Math.min(240, Math.max(160, innerHeight * 0.28));
    let index = 0;
    sections.forEach((s, i) => {
      if (s.getBoundingClientRect().top <= line) index = i;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
      index = sections.length - 1;
    if (active === index) return;
    links[active]?.removeAttribute("aria-current");
    active = index;
    links[index].setAttribute("aria-current", "location");
    current.textContent = sections[index].dataset.chapter!;
    counter.textContent =
      String(index + 1).padStart(2, "0") +
      " / " +
      String(sections.length).padStart(2, "0");
    menu!.style.setProperty(
      "--progress",
      (100 * (index + 1)) / sections.length + "%",
    );
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function close(e: PointerEvent) {
    if (e.target instanceof Node && !menu!.contains(e.target))
      menu!.open = false;
  }
  const resize = new ResizeObserver(schedule);
  resize.observe(page);
  window.addEventListener("scroll", schedule, { passive: true });
  document.addEventListener("pointerdown", close);
  update();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    window.removeEventListener("scroll", schedule);
    document.removeEventListener("pointerdown", close);
    nav.replaceChildren();
  };
}

export function AboutGuide({ label }: { label: string }) {
  return (
    <details
      className="ap-guide"
      key={label}
      ref={follow}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.currentTarget.open = false;
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
    >
      <summary>
        <i />
        <strong>{label}</strong>
        <ChevronDown size={16} />
      </summary>
      <nav aria-label={label} />
    </details>
  );
}
