"use client";
import Image from "next/image";

import { DepthCard } from "./About3D";

import { useRouter } from "next/navigation";
import { ArrowUpRight, Target, Sparkles, Layers3, Globe2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useLanguage } from "@/src/providers";

export interface CompanyStoryProps {
  introduction: string;
  establishmentReason: string;
  businessDevelopment: string;
  productSpecialization: string;
  internationalExperience: string;
  image?: string;
  imageAlt?: string;
}

export default function CompanyStory({
  introduction,
  establishmentReason,
  businessDevelopment,
  productSpecialization,
  internationalExperience,
  image,
  imageAlt,
}: CompanyStoryProps) {
  const router = useRouter();
  const { t } = useLanguage();

  const translations = t.aboutUs.story;

  const storyItems = [
    {
      number: "01",
      title: translations.whyWeStarted,
      description: establishmentReason,
      icon: Target,
    },
    {
      number: "02",
      title: translations.ourDevelopment,
      description: businessDevelopment,
      icon: Sparkles,
    },
    {
      number: "03",
      title: translations.ourSpecialization,
      description: productSpecialization,
      icon: Layers3,
    },
    {
      number: "04",
      title: translations.internationalExperience,
      description: internationalExperience,
      icon: Globe2,
    },
  ];

  return (
    <section id="story" data-chapter={translations.eyebrow}>
      <div className="ap-album">
        <div>
          <div className="ap-label">{translations.eyebrow}</div>
          <h2>{t.aboutUs.profile.story}</h2>
          <p>{introduction}</p>
          <DepthCard as="figure" className="ap-team" strength={7}>
            <div>
              <Image
                fill
                src={image || "/manufacturing-atelier/story/team.webp"}
                alt={
                  image
                    ? imageAlt || translations.imageAlt
                    : t.aboutUs.profile.photos[3]
                }
                sizes="(max-width:850px) 92vw, 50vw"
              />
            </div>
            <figcaption>
              {t.aboutUs.profile.photos[3]}
              <b aria-hidden="true">CC</b>
            </figcaption>
          </DepthCard>
        </div>
        <div className="ap-stories">
          {storyItems.map((item) => (
            <DepthCard as="article" strength={3} key={item.number}>
              <span className="ap-icon">
                <item.icon />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </DepthCard>
          ))}
          <Button variant="outline" onClick={() => router.push("/inquiry")}>
            {translations.discussProject}
            <ArrowUpRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
