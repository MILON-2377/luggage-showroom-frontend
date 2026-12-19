"use client";

import type { RefObject } from "react";

import type { Language } from "../../types/faq.types";
import AiAssistantCard from "./AiAssistantCard";
import AiChatPanel from "./AiChatPanel";

type FaqChatSidebarProps = {
  sidebarRef: RefObject<HTMLElement | null>;
  ariaLabel: string;
  localeKey: string;
  language: Language;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export default function FaqChatSidebar({
  sidebarRef,
  ariaLabel,
  localeKey,
  language,
  isOpen,
  onOpen,
  onClose,
}: FaqChatSidebarProps) {
  return (
    <aside
      ref={sidebarRef}
      tabIndex={-1}
      aria-label={ariaLabel}
      className="min-w-0 scroll-mt-28 rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-accent/50 lg:sticky lg:top-24"
    >
      {isOpen ? (
        <AiChatPanel key={localeKey} language={language} onClose={onClose} />
      ) : (
        <AiAssistantCard onOpen={onOpen} />
      )}
    </aside>
  );
}