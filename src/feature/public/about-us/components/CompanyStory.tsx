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
    <section className="ap-wrap ap-pair ap-story">
      <DepthCard className="ap-team" strength={2}>
        <Image
          fill
          unoptimized
          src={image || "/manufacturing-atelier/story/team.webp"}
          alt={imageAlt || translations.imageAlt}
        />
      </DepthCard>
      <div>
        <small>{translations.eyebrow}</small>
        <h2>{t.aboutUs.atelier.story}</h2>
        <p>{introduction}</p>
        {storyItems.map(({ number, title, description, icon: Icon }) => (
          <details key={number} open={number === "01"}>
            <summary>
              <Icon size={19} />
              {title}
            </summary>
            <p>{description}</p>
          </details>
        ))}
        <Button
          className="mt-6 bg-[#671426] text-white hover:bg-[#45101b]"
          onClick={() => router.push("/quote")}
        >
          {translations.discussProject}
          <ArrowUpRight />
        </Button>
      </div>
    </section>
  );
}
