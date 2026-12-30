"use client";

import AboutDispatch from "./AboutDispatch";
import { DepthCard } from "./About3D";

import { Store, ShoppingBag, Users } from "lucide-react";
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

  const customerIcons = [Store, ShoppingBag, Users, Store, ShoppingBag];

  return (
    <>
      <section className="ap-wrap ap-pair ap-buyers">
        <div>
          <small>{translations.customerTypes}</small>
          <h2>{t.aboutUs.atelier.buyers}</h2>
          <p>{t.aboutUs.atelier.intro}</p>
          {[exportRegions, countries, brands].map(
            (items, i) =>
              items.length > 0 && <p key={i}>{items.join(" · ")}</p>,
          )}
        </div>
        <div>
          {customerTypes.map((name, i) => {
            const Icon = customerIcons[i % customerIcons.length];
            return (
              <DepthCard key={name} className="ap-row" strength={2}>
                <Icon />
                <div>
                  <h3>{name}</h3>
                  <p>{t.aboutUs.atelier.tips[i]}</p>
                </div>
              </DepthCard>
            );
          })}
        </div>
      </section>
      <AboutDispatch copy={t.aboutUs.atelier.dispatch} />
    </>
  );
}
