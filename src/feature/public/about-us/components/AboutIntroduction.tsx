"use client";

import Image from "next/image";
import { DepthCard } from "./About3D";

import { useRouter } from "next/navigation";
import { ArrowUpRight, Layers3, Workflow } from "lucide-react";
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
  productFamilies,
  description,
}: AboutIntroductionProps) {
  const router = useRouter();
  const { t } = useLanguage();

  const translations = t.aboutUs.introduction;

  return (
    <>
      <section className="ap-hero">
        <div className="ap-scene">
          <Image
            fill
            priority
            unoptimized
            src="/manufacturing-atelier/production/sewing.webp"
            alt=""
          />
        </div>
        <div className="ap-wrap">
          <div className="ap-copy">
            <small>
              {translations.eyebrow}{" "}
              {establishmentYear && (
                <>
                  {" "}
                  · {translations.established} {establishmentYear}
                </>
              )}
            </small>
            <h1>{companyName}</h1>
            <strong>{specialization}</strong>
            <p>{description}</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Button
                className="bg-[#fbe4b8] text-[#401021] hover:bg-white"
                onClick={() => router.push("/quote")}
              >
                {translations.requestQuote}
                <ArrowUpRight />
              </Button>
              <Button
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
                onClick={() => router.push("/manufacturing")}
              >
                {translations.exploreManufacturing}
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="ap-wrap ap-gallery">
        <div className="ap-pair">
          <div>
            <small>{translations.productsTitle}</small>
            <h2>{t.aboutUs.atelier.craft}</h2>
          </div>
          <div className="ap-tags">
            {productFamilies.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div className="ap-photos">
          {["materials", "stitching", "finishing"].map((photo, i) => (
            <DepthCard key={photo} as="figure" strength={2}>
              <Image
                fill
                unoptimized
                src={"/manufacturing-atelier/story/" + photo + ".webp"}
                alt=""
              />
              <figcaption>
                <i>0{i + 1}</i>
                {t.aboutUs.atelier.captions[i]}
              </figcaption>
            </DepthCard>
          ))}
        </div>
        <div className="ap-process">
          <div>
            <Layers3 aria-hidden="true" />
            <small>{t.aboutUs.purpose.materialsTitle}</small>
            {t.aboutUs.purpose.materials.join(" / ")}
          </div>
          <div>
            <Workflow aria-hidden="true" />
            <small>{t.aboutUs.purpose.processTitle}</small>
            {t.aboutUs.purpose.process.join(" → ")}
          </div>
        </div>
      </section>
    </>
  );
}
