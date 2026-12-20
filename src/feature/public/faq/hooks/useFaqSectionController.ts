"use client";
import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type RefObject,
} from "react";

import type { Language } from "../types/faq.types";
import { ALL_FAQ_CATEGORY, usePublicFaqs } from "./usePublicFaqs";

function resolveApiLanguage(locale: string): Language {
    return locale.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function getScrollBehavior(): ScrollBehavior {
    if (typeof window === "undefined") return "auto";
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth";
}

export function useFaqSectionController(locale: string) {
    const apiLanguage = resolveApiLanguage(locale);

    const {
        categoryNames,
        filteredItems,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        isLoading,
        error,
    } = usePublicFaqs(apiLanguage);

    const [openId, setOpenId] = useState<string | null>(null);
    const [chatOpen, setChatOpen] = useState(false);

    const answersRef: RefObject<HTMLDivElement | null> =
        useRef<HTMLDivElement>(null);

    const chatRef = useRef<HTMLElement>(null);
    const openerRef = useRef<HTMLElement | null>(null);

    const [prevLocale, setPrevLocale] = useState(locale);
    if (prevLocale !== locale) {
        setPrevLocale(locale);
        setSearchQuery("");
        setActiveCategory(ALL_FAQ_CATEGORY);
        setOpenId(null);
    }

    useEffect(() => {
        if (chatOpen) {
            chatRef.current?.focus({ preventScroll: true });
        }
    }, [chatOpen]);

    const tabCategories = useMemo(
        () =>
            categoryNames.map((name) => ({
                id: name,
                label: name === ALL_FAQ_CATEGORY ? "All" : name,
            })),
        [categoryNames],
    );

    const accordionItems = useMemo(
        () =>
            filteredItems.map((item) => ({
                id: item.faq_id,
                category: item.category,
                question: item.question,
                answer: item.answer,
            })),
        [filteredItems],
    );

    const popularItems = useMemo(
        () => accordionItems.slice(0, 4),
        [accordionItems],
    );

    function openChat() {
        openerRef.current =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
        setChatOpen(true);
        chatRef.current?.scrollIntoView({
            behavior: getScrollBehavior(),
            block: "start",
        });
    }

    function closeChat() {
        setChatOpen(false);
        openerRef.current?.focus({ preventScroll: true });
    }

    function selectQuestion(id: string) {
        setActiveCategory(ALL_FAQ_CATEGORY);
        setSearchQuery("");
        setOpenId(id);
        answersRef.current?.scrollIntoView({
            behavior: getScrollBehavior(),
            block: "start",
        });
    }

    function toggleQuestion(id: string) {
        setOpenId((previous) => (previous === id ? null : id));
    }

    return {
        apiLanguage,
        tabCategories,
        accordionItems,
        popularItems,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        isLoading,
        error,
        openId,
        toggleQuestion,
        selectQuestion,
        chatOpen,
        openChat,
        closeChat,
        answersRef,
        chatRef,
    };
}