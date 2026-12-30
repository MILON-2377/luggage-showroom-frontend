"use client";

import { DepthCard } from "./About3D";

import { Flag } from "lucide-react";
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
    <section className="ap-wrap" aria-label={translations.title}>
      {milestones.map(({ year, title, description }) => (
        <DepthCard key={year + title} className="ap-leather" strength={4}>
          <em>{year}</em>
          <div>
            <h3>
              <Flag size={20} />
              {title}
            </h3>
            <p>{description}</p>
          </div>
          <div aria-hidden="true" className="ap-stamp">
            <span>
              C<i>C</i>
            </span>
          </div>
        </DepthCard>
      ))}
    </section>
  );
}
