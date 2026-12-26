"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { useLanguage } from "@/src/providers";

import { recordPageView } from "../api/visitor.api";
import { getOrCreateVisitorId } from "../utils/visitor-cookie";

export function useVisitor(): void {
    const pathname = usePathname();
    const { locale } = useLanguage();

    const lastTrackedPath = useRef<string | null>(null);
    const isInitialPageView = useRef(true);

    useEffect(() => {
        if (!pathname || lastTrackedPath.current === pathname) {
            return;
        }

        // Product detail pages are tracked by ProductDetailsSection
        // so that product_slug is included.
        if (/^\/products\/[^/]+\/?$/.test(pathname)) {
            return;
        }

        lastTrackedPath.current = pathname;

        const searchParams = new URLSearchParams(window.location.search);

        const payload = {
            anonymous_id: getOrCreateVisitorId(),
            path: pathname,
            referrer_url: isInitialPageView.current
                ? document.referrer || null
                : null,
            utm_source: searchParams.get("utm_source"),
            utm_medium: searchParams.get("utm_medium"),
            utm_campaign: searchParams.get("utm_campaign"),
            utm_term: searchParams.get("utm_term"),
            utm_content: searchParams.get("utm_content"),
            language: locale,
        };

        isInitialPageView.current = false;

        void recordPageView(payload).catch(() => {
            // Page-view tracking must not interrupt navigation.
        });
    }, [pathname, locale]);
}