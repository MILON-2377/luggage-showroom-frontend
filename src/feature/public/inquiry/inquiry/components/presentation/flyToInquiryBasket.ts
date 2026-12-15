import { getInquiryProductPhoto } from "./inquiryProductMedia";

const flights = new Map<HTMLElement, Animation>();
const hasReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function visible(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const style = window.getComputedStyle(element);
  return style.visibility !== "hidden" && style.display !== "none" && style.opacity !== "0" && rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
}

function targetBasket(): HTMLElement | undefined {
  return Array.from(document.querySelectorAll<HTMLElement>("[data-inquiry-basket-target]"))
    .find(element => visible(element) && !element.closest("dialog"));
}

function celebrate(target: HTMLElement) {
  if (!target.isConnected || hasReducedMotion()) return;
  const icon = target.querySelector<HTMLElement>("[data-inquiry-basket-icon]") || target;
  icon.animate([
    { transform: "translateY(0) scale(1)" },
    { transform: "translateY(-5px) scale(1.17)", offset: 0.3 },
    { transform: "translateY(2px) scale(.96)", offset: 0.65 },
    { transform: "translateY(0) scale(1)" },
  ], { duration: 480, easing: "ease-out" });
}

function sourceImage(button: HTMLElement, productId: string): HTMLImageElement | null {
  const marked = Array.from(document.querySelectorAll<HTMLElement>("[data-inquiry-product]"))
    .find(element => element.dataset.inquiryProduct === productId);
  const scope = marked || button.closest("article") || button.closest("main");
  return Array.from(scope?.querySelectorAll<HTMLImageElement>("img") || [])
    .find(img => img.complete && img.naturalWidth > 0 && visible(img)) || null;
}

/** Visual feedback only. Never adds an item, delays navigation, or changes the count. */
export function flyProductToInquiryBasket(button: HTMLElement, productId: string): void {
  if (typeof window === "undefined" || hasReducedMotion() || !Element.prototype.animate) return;
  const target = targetBasket();
  if (!target) return;
  const source = sourceImage(button, productId);
  const start = (source || button).getBoundingClientRect();
  const currentPath = window.location.pathname;

  void (async () => {
    const src = source?.currentSrc || source?.src || await Promise.race([
      getInquiryProductPhoto(productId),
      new Promise<null>(resolve => setTimeout(() => resolve(null), 800)),
    ]);
    if (!src || !target.isConnected || !visible(target) || currentPath !== window.location.pathname || hasReducedMotion()) return;
    const targetIcon = target.querySelector<HTMLElement>("[data-inquiry-basket-icon]") || target;
    const end = targetIcon.getBoundingClientRect();
    const width = source ? start.width : Math.min(220, window.innerWidth * .4);
    const height = source ? start.height : width;
    const left = source ? start.left : start.left + start.width / 2 - width / 2;
    const top = source ? start.top : start.top - height;
    const dx = end.left + end.width / 2 - (left + width / 2);
    const dy = end.top + end.height / 2 - (top + height / 2);

    // At most three visual clones, even when several products are added quickly.
    if (flights.size >= 3) {
      const first = flights.entries().next().value;
      if (first) { first[1].cancel(); first[0].remove(); flights.delete(first[0]); }
    }
    const clone = document.createElement("img");
    clone.src = src;
    clone.alt = "";
    clone.setAttribute("aria-hidden", "true");
    clone.dataset.inquiryFlight = "true";
    Object.assign(clone.style, {
      position: "fixed", left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px`,
      objectFit: "contain", pointerEvents: "none", zIndex: "2147483646", transformOrigin: "center",
      filter: "drop-shadow(0 12px 14px #4c241c33)", willChange: "transform, opacity",
    });
    document.body.append(clone);
    const animation = clone.animate([
      { transform: "translate3d(0,0,0) scale(1) rotate(0deg)", opacity: 1, offset: 0 },
      { transform: "translate3d(0,-38px,0) scale(1.04) rotate(-5deg)", opacity: 1, offset: .16 },
      { transform: `translate3d(${dx * .5}px,${dy * .5 - 75}px,0) scale(.55) rotate(-8deg)`, opacity: 1, offset: .52 },
      { transform: `translate3d(${dx * .9}px,${dy - 20}px,0) scale(.16) rotate(3deg)`, opacity: .95, offset: .86 },
      { transform: `translate3d(${dx}px,${dy}px,0) scale(.035) rotate(0deg)`, opacity: 0, offset: 1 },
    ], { duration: 1250, easing: "cubic-bezier(.25,.55,.3,1)", fill: "forwards" });
    flights.set(clone, animation);
    const cleanup = () => { clone.remove(); flights.delete(clone); };
    animation.finished.then(() => {
      cleanup();
      if (currentPath === window.location.pathname) celebrate(target);
    }, cleanup);
    // Clean up if a browser suspends the animation or the user navigates away.
    const timeout = window.setTimeout(() => { animation.cancel(); cleanup(); }, 2500);
    void animation.finished.finally(() => window.clearTimeout(timeout)).catch(() => {});
  })().catch(() => {
    // Decorative feedback must never interrupt the existing successful add action.
  });
}
