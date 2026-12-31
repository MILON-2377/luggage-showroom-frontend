"use client";
import Image from "next/image";

import { DepthCard } from "./About3D";

import { useRouter } from "next/navigation";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

export interface AboutIntroductionProps {
  companyName: string;
  specialization: string;
  establishmentYear?: string;
  factoryLocation?: string;
  productFamilies: string[];
  customerTypes: string[];
  description?: string;
}

export default function AboutIntroduction({
  companyName,
  specialization,
  establishmentYear,
  factoryLocation,
  description,
}: AboutIntroductionProps) {
  const router = useRouter();
  const { t } = useLanguage();

  const translations = t.aboutUs.introduction;

  return (
    <section id="company" className="ap-hero" data-chapter={translations.title}>
      <div>
        <div className="ap-label">{translations.eyebrow}</div>
        <h1>{companyName}</h1>
        <p className="ap-lede">{specialization}</p>
        <p>{description}</p>
        <div className="ap-actions">
          <Button onClick={() => router.push("/inquiry")}>
            {translations.requestQuote}
            <ArrowUpRight />
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push("/manufacturing")}
          >
            {translations.exploreManufacturing}
            <ArrowUpRight />
          </Button>
        </div>
      </div>
      <DepthCard as="figure" className="ap-cover" strength={4}>
        <div>
          <Image
            fill
            priority
            sizes="(max-width:850px) 95vw, 48vw"
            src="/manufacturing-atelier/production/sewing.webp"
            alt={t.aboutUs.profile.heroAlt}
          />
        </div>
        <figcaption>
          <MapPin size={19} />
          {factoryLocation}
        </figcaption>
        {establishmentYear && (
          <span className="ap-seal">
            <small>{translations.established}</small>
            {establishmentYear}
          </span>
        )}
      </DepthCard>
    </section>
  );
}
