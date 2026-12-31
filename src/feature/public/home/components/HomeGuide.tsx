"use client";

import { ChevronUp } from "lucide-react";

const stops = [
  [":scope > section:first-of-type", "Home", "首页"],
  ["#collection", "Collections", "产品系列"],
  ["#home-trust", "Our approach", "合作理念"],
  ["#atelier", "Customization", "定制服务"],
  ["#product-engineering", "Engineering", "产品研发"],
  ["#home-production", "Production", "生产流程"],
  ["#quality-control", "Quality control", "质量控制"],
  ["[aria-labelledby=partner-reviews-title]", "Reviews", "客户评价"],
  ["#partnership", "Partnership", "合作伙伴"],
  ["#home-capabilities", "Manufacturing", "制造能力"],
  ["#advantages", "Advantages", "合作优势"],
  ["[aria-labelledby=contact-heading]", "Contact", "联系我们"],
  ["[aria-labelledby=map-heading]", "Map", "地图"],
  ["#contact-methods", "Contact methods", "联系方式"],
  ["#contact-methods + section", "Business hours", "工作时间"],
  ["[aria-labelledby=visit-heading]", "Factory visits", "参观工厂"],
  ["#general-enquiry", "Enquiry", "询盘"],
  ["#partnership-cta", "Start a partnership", "开展合作"],
  [":scope > footer", "Footer", "页脚"],
];

function track(menu: HTMLDetailsElement | null) {
  if (!menu) return;
  const page = menu.parentElement!;
  const buttons = Array.from(menu.querySelectorAll("button"));
  const sections = stops.map(([selector]) =>
    page.querySelector<HTMLElement>(selector),
  );
  const title = menu.querySelector("strong")!;
  let frame = 0;
  function refresh() {
    frame = 0;
    const line = Math.max(100, window.innerHeight * 0.3);
    let active = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= line) active = i;
    });
    if (
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2
    )
      active = sections.length - 1;
    const name = stops[active][page.querySelector('[lang="zh-CN"]') ? 2 : 1];
    if (title.textContent !== name) {
      title.textContent = name;
      menu!.querySelector("[aria-current]")?.removeAttribute("aria-current");
      buttons[active].setAttribute("aria-current", "location");
      menu!.querySelector("summary i")!.textContent = String(
        active + 1,
      ).padStart(2, "0");
    }
    const progress =
      window.scrollY /
      Math.max(1, document.documentElement.scrollHeight - innerHeight);
    menu!.style.setProperty(
      "--read",
      Math.min(100, Math.max(0, 100 * progress)) + "%",
    );
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(refresh);
  }
  buttons.forEach((button, i) => {
    button.hidden = !sections[i];
    button.onclick = () => {
      menu.open = false;
      const top = sections[i]!.getBoundingClientRect().top + scrollY - 90;
      window.scrollTo({
        top,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    };
  });
  function outside(event: PointerEvent) {
    if (event.target instanceof Node && !menu!.contains(event.target))
      menu!.open = false;
  }
  document.addEventListener("pointerdown", outside);
  const size = new ResizeObserver(schedule);
  size.observe(page);
  const lang = new MutationObserver(schedule);
  lang.observe(page, {
    attributes: true,
    subtree: true,
    attributeFilter: ["lang"],
  });
  window.addEventListener("scroll", schedule, { passive: true });
  refresh();
  return () => {
    document.removeEventListener("pointerdown", outside);
    size.disconnect();
    lang.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    buttons.forEach((b) => (b.onclick = null));
  };
}

export default function HomeGuide() {
  return (
    <details
      ref={track}
      className="cc-guide"
      onToggle={(e) => {
        if (e.currentTarget.open) {
          const nav = e.currentTarget.querySelector("nav")!;
          const current = nav.querySelector<HTMLElement>("[aria-current]");
          if (current) nav.scrollTop = current.offsetTop - nav.clientHeight / 2;
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.currentTarget.open = false;
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
    >
      <summary>
        <i>01</i>
        <strong>Home</strong>
        <ChevronUp size={16} />
      </summary>
      <nav>
        {stops.map(([selector, en, zh], i) => (
          <button type="button" key={selector}>
            <small>{String(i + 1).padStart(2, "0")}</small>
            <span lang="en">{en}</span>
            <span data-zh>{zh}</span>
          </button>
        ))}
      </nav>
    </details>
  );
}
