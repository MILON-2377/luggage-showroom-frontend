"use client";

import { DepthCard } from "./About3D";

import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  CircleMinus,
  Clock3,
  Factory,
  FileCheck,
  MapPin,
  Video,
} from "lucide-react";
import Link from "next/link";

import { useLanguage } from "@/src/providers";

export interface CompanyVerificationProps {
  legalCompanyName: string;
  registrationNumber?: string;
  businessLicense?: string;
  factoryAddress: string;
  headOfficeAddress?: string;
  factoryVisitAvailable?: boolean;
  videoAuditAvailable?: boolean;
  factoryVisitUrl?: string;
}

export default function CompanyVerification({
  legalCompanyName,
  registrationNumber,
  businessLicense,
  factoryAddress,
  headOfficeAddress,
  factoryVisitAvailable,
  videoAuditAvailable,
  factoryVisitUrl,
}: CompanyVerificationProps) {
  const { t } = useLanguage();
  const translations = t.aboutUs.verification;

  const details = [
    {
      key: "company",
      icon: Building2,
      label: translations.legalCompanyName,
      value: legalCompanyName,
    },
    {
      key: "registration",
      icon: FileCheck,
      label: translations.registrationNumber,
      value: registrationNumber,
    },
    {
      key: "license",
      icon: FileCheck,
      label: translations.businessLicense,
      value: businessLicense,
    },
    {
      key: "factory",
      icon: MapPin,
      label: translations.factoryAddress,
      value: factoryAddress,
    },
    {
      key: "office",
      icon: MapPin,
      label: translations.headOfficeAddress,
      value: headOfficeAddress,
    },
  ].filter(
    (item): item is typeof item & { value: string } =>
      typeof item.value === "string" && item.value.trim().length > 0,
  );

  const accessOptions = [
    {
      key: "visit",
      icon: Factory,
      title: translations.factoryVisits,
      available: factoryVisitAvailable,
      description:
        factoryVisitAvailable === undefined
          ? translations.visitPending
          : factoryVisitAvailable
            ? translations.visitAvailable
            : translations.visitUnavailable,
      href: factoryVisitUrl,
    },
    {
      key: "video",
      icon: Video,
      title: translations.videoFactoryAudit,
      available: videoAuditAvailable,
      description:
        videoAuditAvailable === undefined
          ? translations.videoAuditPending
          : videoAuditAvailable
            ? translations.videoAuditAvailable
            : translations.videoAuditUnavailable,
      href: undefined,
    },
  ];

  return (
    <section id="verification" data-chapter={translations.eyebrow}>
      <div className="ap-label">{translations.eyebrow}</div>
      <h2>{translations.title}</h2>
      <div className="ap-split">
        <DepthCard className="ap-record">
          <dl>
            {details.map((item) => (
              <div key={item.key}>
                <dt>
                  <item.icon size={18} />
                  {item.label}
                </dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </DepthCard>
        <div>
          <p>{translations.description}</p>
          {accessOptions.map((option) => {
            const Status =
              option.available === undefined
                ? Clock3
                : option.available
                  ? CheckCircle2
                  : CircleMinus;
            return (
              <article key={option.key}>
                <option.icon />
                <div>
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                  {option.href && (
                    <a href={option.href}>
                      {translations.viewVisitInformation}
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
                <Status size={16} />
              </article>
            );
          })}
          <Link className="ap-link" href="/contact-us#general-enquiry">
            {t.aboutUs.profile.verify}
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
