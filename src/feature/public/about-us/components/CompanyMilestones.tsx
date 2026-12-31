"use client";

import { DepthCard } from "./About3D";

import { useLanguage } from "@/src/providers";

export interface CompanyMilestone {
  year: string;
  title: string;
  description: string;
}

export interface CompanyMilestonesProps {
  milestones: CompanyMilestone[];
}

export default function CompanyMilestones({
  milestones,
}: CompanyMilestonesProps) {
  const { t } = useLanguage();
  const translations = t.aboutUs.milestones;

  if (milestones.length === 0) return null;

  return (
    <section id="founding" data-chapter={translations.title}>
      {milestones.map((m) => (
        <DepthCard
          key={m.year + m.title}
          className="ap-year ap-leather"
          as="article"
          strength={3}
        >
          <strong>{m.year}</strong>
          <div>
            <h2>{m.title}</h2>
            <p>{m.description}</p>
          </div>
          <span className="ap-pin" aria-hidden="true">
            <span className="ap-pendant">
              <span className="ap-seal">CC</span>
            </span>
          </span>
        </DepthCard>
      ))}
    </section>
  );
}
