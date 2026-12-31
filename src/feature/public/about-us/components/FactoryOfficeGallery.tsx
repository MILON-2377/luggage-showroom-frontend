"use client";
import Image from "next/image";

import { DepthCard } from "./About3D";

import { useState } from "react";
import GalleryLightbox from "./GalleryLightbox";

import { useRouter } from "next/navigation";
import { ArrowUpRight, Expand } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

export interface FactoryOfficeGalleryProps {
  images: GalleryImage[];
}

export default function FactoryOfficeGallery({
  images,
}: FactoryOfficeGalleryProps) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { t } = useLanguage();
  const translations = t.aboutUs.gallery;

  if (images.length === 0) return null;

  return (
    <section id="workshop" data-chapter={t.aboutUs.profile.factory}>
      <div className="ap-label">{t.aboutUs.profile.factory}</div>
      <h2>{t.aboutUs.profile.process}</h2>
      <div className="ap-prints">
        {images.map((image, index) => (
          <DepthCard as="figure" strength={9} key={image.src}>
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={translations.viewImage + " " + image.alt}
            >
              <span className="ap-negative">
                <Image
                  src={image.src}
                  alt={image.alt || translations.imageAlt}
                  fill
                  sizes="(max-width:950px) 46vw, 26vw"
                />
                <Expand size={17} />
              </span>
              <span className="ap-caption">
                <i>0{index + 1}</i>
                {image.alt}
              </span>
            </button>
          </DepthCard>
        ))}
      </div>
      <div className="ap-actions">
        <Button onClick={() => router.push("/manufacturing")}>
          {translations.seeFactory}
          <ArrowUpRight />
        </Button>
        <Button variant="outline" onClick={() => router.push("/inquiry")}>
          {translations.requestQuote}
          <ArrowUpRight />
        </Button>
      </div>
      <GalleryLightbox
        images={images}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChange={setActiveIndex}
      />
    </section>
  );
}
