"use client";

import { Suspense, useState, type PointerEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Layers3, Menu } from "lucide-react";

import { Button, buttonVariants } from "@/src/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/src/components/ui/sheet";
import {
  publicNavigation,
  resolvePublicNavigationLabel,
} from "@/src/feature/config/public-navigation";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "@/src/providers";

function tiltCard(event: PointerEvent<HTMLAnchorElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  event.currentTarget.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-2px)`;
}

function resetCard(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.transform =
    "rotateX(0deg) rotateY(0deg) translateY(0px)";
}

function MobileNavigationLinks({
  links,
  ariaLabel,
  onNavigate,
}: {
  links: Record<string, string | undefined>;
  ariaLabel: string;
  onNavigate: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label={ariaLabel} className="relative flex flex-col gap-3 px-6 pb-8">
      {publicNavigation.map((item, index) => {
        const label = resolvePublicNavigationLabel(item, links);
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(`${item.href}/`));

        return (
          <div key={item.href} className="relative [perspective:900px]">
            <Link
              href={item.href}
              onClick={onNavigate}
              onPointerMove={tiltCard}
              onPointerLeave={resetCard}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group relative flex items-center justify-between rounded-2xl border px-4 py-3.5 transition-all duration-200 will-change-transform outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
                isActive
                  ? "border-primary/50 bg-primary/10 text-foreground shadow-sm"
                  : "border-border/60 bg-card/60 text-foreground/90 hover:border-primary/40 hover:bg-accent/50 hover:text-foreground",
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "font-mono text-xs tabular-nums",
                    isActive ? "font-semibold text-primary" : "text-muted-foreground",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base font-semibold tracking-tight">
                  {label}
                </span>
              </div>

              <ArrowUpRight
                className={cn(
                  "size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              />
            </Link>
          </div>
        );
      })}
    </nav>
  );
}

export function MobileNavigation() {
  const { t } = useLanguage();
  const c = t.mobileNavigation;
  const [open, setOpen] = useState(false);

  const links = c.links as Record<string, string | undefined>;

  return (
    <div className="min-[72rem]:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon" aria-label={c.openNavigation}>
              <Menu className="size-5" />
            </Button>
          }
        />

        <SheetContent
          side="right"
          aria-describedby={undefined}
          className="
            isolate flex w-[min(94vw,410px)] max-w-none flex-col justify-between gap-0
            overflow-y-auto overscroll-contain
            border-l border-accent/30 bg-background p-0
            shadow-[-28px_0_100px_-20px_rgba(0,0,0,0.5)]
          "
        >
          <div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-primary/10 blur-3xl"
            />

            <SheetHeader className="px-6 pt-6 pb-5 text-left">
              <SheetTitle className="flex items-center gap-2 text-lg font-extrabold tracking-widest uppercase">
                <Layers3 className="size-4 text-primary" />
                <span>BAGGUAGE</span>
              </SheetTitle>
            </SheetHeader>

            <Suspense fallback={null}>
              <MobileNavigationLinks
                links={links}
                ariaLabel={c.navigationLabel}
                onNavigate={() => setOpen(false)}
              />
            </Suspense>
          </div>

          <div className="border-t border-border/60 bg-background/80 p-6 backdrop-blur-sm">
            <Link
              href="/inquiry"
              onClick={() => setOpen(false)}
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "group w-full justify-center gap-2 font-semibold shadow-sm",
              )}
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}