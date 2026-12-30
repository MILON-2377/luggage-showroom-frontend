"use client";

import { DepthCard } from "./About3D";

import { CalendarDays, Factory, Users, Workflow, Package } from "lucide-react";
import { useLanguage } from "@/src/providers";

export interface CompanyStatisticsProps {
  yearsInBusiness?: string;
  factoryFloorArea?: string;
  workforce?: string;
  productionLines?: string;
  monthlyProductionCapacity?: string;
}

export default function CompanyStatistics({
  yearsInBusiness,
  factoryFloorArea,
  workforce,
  productionLines,
  monthlyProductionCapacity,
}: CompanyStatisticsProps) {
  const { t } = useLanguage();
  const translations = t.aboutUs.statistics;

  const statistics = [
    {
      label: translations.yearsInBusiness,
      value: yearsInBusiness,
      icon: CalendarDays,
    },
    {
      label: translations.factoryFloorArea,
      value: factoryFloorArea,
      icon: Factory,
    },
    {
      label: translations.workforce,
      value: workforce,
      icon: Users,
    },
    {
      label: translations.productionLines,
      value: productionLines,
      icon: Workflow,
    },
    {
      label: translations.monthlyProductionCapacity,
      value: monthlyProductionCapacity,
      icon: Package,
    },
  ].filter(
    (item): item is typeof item & { value: string } =>
      typeof item.value === "string" && item.value.trim().length > 0,
  );

  if (statistics.length === 0) return null;

  return (
    <section className="ap-wrap ap-facts" aria-label={translations.title}>
      <div className="ap-stats">
        {statistics.map(({ label, value, icon: Icon }) => (
          <DepthCard key={label} className="ap-tile">
            <Icon />
            <div>
              <strong>{value}</strong>
              {label}
            </div>
          </DepthCard>
        ))}
      </div>
    </section>
  );
}
