import { ChevronDown } from "lucide-react";

function trackSections(menu: HTMLDetailsElement | null) {
  if (!menu) return;
  const page = menu.closest("main")!;
  const sections = Array.from(
    page.querySelectorAll<HTMLElement>(
      ":scope > section, :scope > div[lang] > section",
    ),
  );
  const nav = menu.querySelector("nav")!;
  const name = menu.querySelector("strong")!;
  const number = menu.querySelector("small")!;
  const format = (n: number) => String(n).padStart(2, "0");
  const entries = sections.map((section, index) => {
    const heading = section.querySelector("h1,h2")!;
    const title =
      (index === 1
        ? heading
        : heading.previousElementSibling
      )?.textContent?.trim() ||
      heading.textContent ||
      "";
    if (!section.id) section.id = "mf-chapter-" + (index + 1);
    const link = document.createElement("a");
    link.href = "#" + section.id;
    link.textContent = format(index + 1) + "  " + title;
    link.onclick = () => {
      menu.open = false;
    };
    nav.append(link);
    return { link, title, section };
  });
  let current = -1,
    frame = 0;
  function update() {
    frame = 0;
    let selected = 0;
    const line = Math.min(250, Math.max(165, innerHeight * 0.3));
    entries.forEach(({ section }, index) => {
      if (section.getBoundingClientRect().top <= line) selected = index;
    });
    if (current === selected) return;
    entries[current]?.link.removeAttribute("aria-current");
    current = selected;
    const entry = entries[current];
    entry.link.setAttribute("aria-current", "location");
    name.textContent = entry.title;
    number.textContent = format(current + 1) + " / " + format(entries.length);
    menu!.style.setProperty(
      "--read",
      ((current + 1) / entries.length) * 100 + "%",
    );
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function dismiss(e: Event) {
    if (e.target instanceof Node && !menu!.contains(e.target))
      menu!.open = false;
  }
  function showCurrent() {
    if (menu!.open)
      nav.scrollTop = Math.max(
        0,
        entries[current].link.offsetTop - nav.clientHeight / 2,
      );
  }
  update();
  menu.addEventListener("toggle", showCurrent);
  window.addEventListener("scroll", schedule, { passive: true });
  document.addEventListener("pointerdown", dismiss);
  document.addEventListener("focusin", dismiss);
  const resize = new ResizeObserver(schedule);
  sections.forEach((s) => resize.observe(s));
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    menu.removeEventListener("toggle", showCurrent);
    window.removeEventListener("scroll", schedule);
    document.removeEventListener("pointerdown", dismiss);
    document.removeEventListener("focusin", dismiss);
    nav.replaceChildren();
  };
}
export default function ManufacturingGuide() {
  return (
    <aside className="mf-guide">
      <details
        ref={trackSections}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.currentTarget.open = false;
            e.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary>
          <small />
          <strong />
          <ChevronDown size={16} />
        </summary>
        <nav />
      </details>
    </aside>
  );
}
