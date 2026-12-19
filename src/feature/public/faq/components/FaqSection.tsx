"use client";

import { useLanguage } from "@/src/providers";

import { useFaqSectionController } from "../hooks/useFaqSectionController";
import FaqChatSidebar from "./chat/FaqChatSidebar";
import FaqAnswersColumn from "./faq-list/FaqAnswersColumn";
import FaqContactCta from "./faq-list/FaqContactCta";
import PopularQuestions from "./faq-list/PopularQuestions";
import FaqHero from "./hero/FaqHero";
import FaqSearch from "./hero/FaqSearch";

export default function FaqSection() {
  const { t, locale } = useLanguage();
  const c = t.faq;
  const ctrl = useFaqSectionController(locale);

  return (
    <main className="w-full bg-background text-foreground">
      <FaqHero onAsk={ctrl.openChat} />

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <FaqSearch value={ctrl.searchQuery} onChange={ctrl.setSearchQuery} />

        {ctrl.popularItems.length > 0 && (
          <PopularQuestions
            items={ctrl.popularItems}
            onSelect={ctrl.selectQuestion}
          />
        )}

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <FaqAnswersColumn
            containerRef={ctrl.answersRef}
            title={c.questionsTitle}
            resultsLabel={c.resultsLabel}
            categories={ctrl.tabCategories}
            selectedCategory={ctrl.activeCategory}
            onSelectCategory={ctrl.setActiveCategory}
            items={ctrl.accordionItems}
            openId={ctrl.openId}
            onToggleItem={ctrl.toggleQuestion}
            isLoading={ctrl.isLoading}
            error={ctrl.error}
          />

          <FaqChatSidebar
            sidebarRef={ctrl.chatRef}
            ariaLabel={c.ai.assistant}
            localeKey={locale}
            language={ctrl.apiLanguage}
            isOpen={ctrl.chatOpen}
            onOpen={ctrl.openChat}
            onClose={ctrl.closeChat}
          />
        </div>
      </div>

      <FaqContactCta />
    </main>
  );
}