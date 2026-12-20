"use client";

import type { RefObject } from "react";
import { ArrowUpRight, Bot, Sparkles } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

import type { Language } from "../../types/faq.types";
import AiChatPanel from "./AiChatPanel";

interface FaqChatSidebarProps {
  sidebarRef: RefObject<HTMLDivElement | null>;
  ariaLabel: string;
  localeKey: string;
  language?: Language;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export default function FaqChatSidebar({
  sidebarRef,
  ariaLabel,
  localeKey,
  language,
  isOpen,
  onOpen,
  onClose,
}: FaqChatSidebarProps) {
  const { t } = useLanguage();
  const c = t.faq.ai;

  return (
    <aside
      ref={sidebarRef}
      aria-label={ariaLabel}
      className="lg:sticky lg:top-28"
    >
      {isOpen ? (
        <AiChatPanel
          key={localeKey}
          onClose={onClose}
          language={language}
        />
      ) : (
        <div className="overflow-hidden rounded-[28px] border border-accent/30 bg-surface p-6 shadow-[0_20px_50px_-35px_rgba(0,0,0,0.45)]">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-background px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
            <Sparkles className="size-3" aria-hidden="true" />
            {c.assistant}
          </div>

          <div className="mt-5 flex items-start gap-3.5">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-primary text-primary-foreground"
            >
              <Bot className="size-5 text-accent" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-serif text-2xl leading-snug text-primary">
                {c.assistant}
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-secondary">
                {c.welcome}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="accent"
            size="lg"
            onClick={onOpen}
            className="mt-6 w-full justify-between rounded-xl"
          >
            <span>{t.faq.hero.cta}</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Button>

          <p className="mt-3 text-[10px] leading-5 text-secondary">
            {c.note}
          </p>
        </div>
      )}
    </aside>
  );
}