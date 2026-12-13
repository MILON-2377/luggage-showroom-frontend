"use client";

import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useLanguage } from "@/src/providers";

import type { InquiryContactDraft } from "../../hooks/useInquirySubmit";

interface InquiryContactSectionProps {
  contact: InquiryContactDraft;
  fieldErrors: Record<string, string>;
  onChange: <K extends keyof InquiryContactDraft>(
    field: K,
    value: InquiryContactDraft[K],
  ) => void;
}

export default function InquiryContactSection({
  contact,
  fieldErrors,
  onChange,
}: InquiryContactSectionProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="inquiry-customer-name" className="text-xs text-secondary">
            {isZh ? "您的姓名 *" : "Your Name *"}
          </Label>
          <Input
            id="inquiry-customer-name"
            type="text"
            required
            value={contact.customerName}
            onChange={(e) => onChange("customerName", e.target.value)}
            placeholder={isZh ? "例如：张明" : "e.g. Alex Morgan"}
            className="h-10 rounded-xl text-xs"
          />
          {fieldErrors.customer_name && (
            <p className="text-xs text-destructive">{fieldErrors.customer_name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="inquiry-email" className="text-xs text-secondary">
            {isZh ? "工作邮箱 *" : "Work Email *"}
          </Label>
          <Input
            id="inquiry-email"
            type="email"
            required
            value={contact.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="buyer@company.com"
            className="h-10 rounded-xl text-xs"
          />
          {fieldErrors.email && (
            <p className="text-xs text-destructive">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="inquiry-company" className="text-xs text-secondary">
            {isZh ? "公司 / 品牌名称" : "Company / Brand"}
          </Label>
          <Input
            id="inquiry-company"
            type="text"
            value={contact.companyName}
            onChange={(e) => onChange("companyName", e.target.value)}
            placeholder={isZh ? "选填" : "Optional"}
            className="h-10 rounded-xl text-xs"
          />
          {fieldErrors.company_name && (
            <p className="text-xs text-destructive">{fieldErrors.company_name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="inquiry-phone" className="text-xs text-secondary">
            {isZh ? "联系电话 / WhatsApp" : "Phone / WhatsApp"}
          </Label>
          <Input
            id="inquiry-phone"
            type="tel"
            value={contact.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder={isZh ? "选填" : "Optional"}
            className="h-10 rounded-xl text-xs"
          />
          {fieldErrors.phone && (
            <p className="text-xs text-destructive">{fieldErrors.phone}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="inquiry-country" className="text-xs text-secondary">
            {isZh ? "国家 / 地区" : "Country / Region"}
          </Label>
          <Input
            id="inquiry-country"
            type="text"
            value={contact.country}
            onChange={(e) => onChange("country", e.target.value)}
            placeholder={isZh ? "例如：United States" : "e.g. United States"}
            className="h-10 rounded-xl text-xs"
          />
          {fieldErrors.country && (
            <p className="text-xs text-destructive">{fieldErrors.country}</p>
          )}
        </div>
      </div>

      <div className="sr-only" aria-hidden="true">
        <Label htmlFor="inquiry-website-hp">Website</Label>
        <Input
          id="inquiry-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={contact.website}
          onChange={(e) => onChange("website", e.target.value)}
        />
      </div>
    </div>
  );
}