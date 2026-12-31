"use client";

import { DepthCard } from "./About3D";

import { Globe2, Store, ShoppingBag, Users } from "lucide-react";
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

  const customerIcons = [Store, ShoppingBag, Users];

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
      <DepthCard className="ap-buyers">
        {customerTypes.map((customer, index) => {
          const Icon = customerIcons[index % customerIcons.length];
          return (
            <div key={customer}>
              <Icon />
              <h3>{customer}</h3>
              <small>0{index + 1}</small>
            </div>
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
      </DepthCard>
    </section>
  );
}
