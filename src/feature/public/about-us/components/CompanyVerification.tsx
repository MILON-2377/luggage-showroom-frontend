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
import { buttonVariants } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";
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
    <section className="ap-wrap ap-pair ap-verify">
      <div>
        <small>{translations.eyebrow}</small>
        <h2>{translations.title}</h2>
        <p>{translations.description}</p>
        {details.map(({ key, label, value, icon: Icon }) => (
          <div className="ap-row" key={key}>
            <Icon />
            <div>
              <small>{label}</small>
              {value}
            </div>
          </div>
        ))}
      </div>
      <div>
        {accessOptions.map((option) => {
          const Status =
            option.available === undefined
              ? Clock3
              : option.available
                ? CheckCircle2
                : CircleMinus;
          return (
            <DepthCard key={option.key} className="ap-tile">
              <h3>
                <option.icon />
                {option.title}
              </h3>
              <p>
                <Status size={16} />
                {option.description}
              </p>
              {option.href && (
                <a
                  href={option.href}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "mt-3 whitespace-normal",
                  )}
                >
                  {translations.viewVisitInformation}
                  <ArrowUpRight />
                </a>
              )}
            </DepthCard>
          );
        })}
      </div>
    </section>
  );
}
