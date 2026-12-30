"use client";

import { useLanguage } from "@/src/providers";

import { useFaqSectionController } from "../hooks/useFaqSectionController";
import FaqChatSidebar from "./chat/FaqChatSidebar";
import FaqShowcase from "./FaqShowcase";
import FaqContactCta from "./faq-list/FaqContactCta";
import FaqHero from "./hero/FaqHero";

export default function FaqSection() {
  const { t, locale } = useLanguage();
  const c = t.faq;
  const ctrl = useFaqSectionController(locale);

  return (
    <main className="faq-page w-full bg-background text-foreground">
      <FaqHero onAsk={ctrl.openChat} />

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <FaqShowcase copy={t.oemOdm}>
          <FaqChatSidebar
            sidebarRef={ctrl.chatRef}
            ariaLabel={c.ai.assistant}
            localeKey={locale}
            language={ctrl.apiLanguage}
            isOpen={ctrl.chatOpen}
            onOpen={ctrl.openChat}
            onClose={ctrl.closeChat}
          />
        </FaqShowcase>
      </div>

      <FaqContactCta />
    </main>
  );
}