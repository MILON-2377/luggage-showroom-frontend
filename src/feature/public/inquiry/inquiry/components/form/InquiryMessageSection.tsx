"use client";

import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useLanguage } from "@/src/providers";

import type { InquiryContactDraft } from "../../hooks/useInquirySubmit";

interface InquiryMessageSectionProps {
  contact: InquiryContactDraft;
  fieldErrors: Record<string, string>;
  onChange: <K extends keyof InquiryContactDraft>(
    field: K,
    value: InquiryContactDraft[K],
  ) => void;
}

export default function InquiryMessageSection({
  contact,
  fieldErrors,
  onChange,
}: InquiryMessageSectionProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="inquiry-subject" className="text-xs text-secondary">
          {isZh ? "询盘主题" : "Subject"}
        </Label>
        <Input
          id="inquiry-subject"
          type="text"
          value={contact.subject}
          onChange={(e) => onChange("subject", e.target.value)}
          placeholder={
            isZh
              ? "例如：2026 春夏款批量采购与定制报价"
              : "e.g. Bulk wholesale pricing & custom sizing inquiry"
          }
          className="h-11 rounded-xl text-xs"
        />
        {fieldErrors.subject && (
          <p className="text-xs text-destructive">{fieldErrors.subject}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="inquiry-message" className="text-xs text-secondary">
          {isZh ? "详细需求说明 *" : "Inquiry Details & Requirements *"}
        </Label>
        <textarea
          id="inquiry-message"
          rows={5}
          required
          value={contact.message}
          onChange={(e) => onChange("message", e.target.value)}
          placeholder={
            isZh
              ? "请填写目标交期、贸易条款（FOB/CIF/EXW）、包装要求、面料或定制细节..."
              : "Share target delivery timeline, trade terms (FOB/CIF/EXW), packaging needs, or customization notes..."
          }
          className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-xs leading-6 text-primary placeholder:text-secondary focus-visible:border-ring focus-visible:outline-none"
        />
        {fieldErrors.message && (
          <p className="text-xs text-destructive">{fieldErrors.message}</p>
        )}
      </div>
    </div>
  );
}