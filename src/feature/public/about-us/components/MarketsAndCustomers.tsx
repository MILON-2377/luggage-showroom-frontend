"use client";

import { DepthCard } from "./About3D";

import { Globe2, Store, Boxes, ShoppingCart, Tags } from "lucide-react";
import { useLanguage } from "@/src/providers";

export interface MarketsAndCustomersProps {
  exportRegions: string[];
  countries?: string[];
  customerTypes: string[];
  brands?: string[];
}

export default function MarketsAndCustomers({
  exportRegions,
  countries = [],
  customerTypes,
  brands = [],
}: MarketsAndCustomersProps) {
  const { t } = useLanguage();
  const translations = t.aboutUs.markets;

  const customerIcons = [Globe2, Boxes, Store, ShoppingCart, Tags];

  return (
    <section
      id="buyers"
      data-chapter={translations.customerTypes}
      className="ap-split"
    >
      <div>
        <div className="ap-label">{translations.eyebrow}</div>
        <h2>{t.aboutUs.profile.customers}</h2>
        <p>{t.aboutUs.profile.logistics}</p>
        <div className="ap-road" aria-hidden="true">
          <Globe2 />
          <div>
            <span>
              <b>CC</b>
              <i />
              <i />
            </span>
          </div>
          <Store />
        </div>
      </div>
      <div className="ap-buyers">
        {customerTypes.map((customer, index) => {
          const Icon = customerIcons[index % customerIcons.length];
          return (
            <DepthCard
              as="article"
              className="ap-leather"
              strength={6}
              key={customer}
            >
              <span aria-hidden="true">
                <Icon />
              </span>
              <h3>{customer}</h3>
              <small>0{index + 1}</small>
            </DepthCard>
          );
        })}
        {exportRegions.length > 0 && (
          <p>
            {translations.regions} · {exportRegions.join(", ")}
          </p>
        )}
        {countries.length > 0 && (
          <p>
            {translations.countries} · {countries.join(", ")}
          </p>
        )}
        {brands.length > 0 && (
          <p>
            {translations.businessPartners} · {brands.join(", ")}
          </p>
        )}
      </div>
    </section>
  );
}
