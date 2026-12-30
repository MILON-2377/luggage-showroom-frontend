"use client";

import { AlertCircle, CheckCircle2, MessageSquareDot, XCircle } from "lucide-react";

import { useLanguage } from "@/src/providers";

import type { QuotationStatus } from "../../types/quotation.types";
import {
  formatQuotationDate,
  isQuotationExpired,
} from "../../utils/quotation.utils";

interface QuotationDecisionBannerProps {
  status: QuotationStatus;
  validUntil: string | null;
  actionTimestamp?: string | null;
  changeRequestSubmitted?: boolean;
}

export default function QuotationDecisionBanner({
  status,
  validUntil,
  actionTimestamp = null,
  changeRequestSubmitted = false,
}: QuotationDecisionBannerProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const normalized = status.toLowerCase();
  const expired = isQuotationExpired(status, validUntil);
  const formattedTimestamp = formatQuotationDate(actionTimestamp, locale);

  if (normalized === "accepted") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-900 dark:text-emerald-200"
      >
        <CheckCircle2
          className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
          aria-hidden="true"
        />
        <div>
          <p className="font-medium">
            {isZh
              ? "您已确认接受此份商业报价单。"
              : "You have accepted this quotation."}
          </p>
          <p className="mt-0.5 opacity-85">
            {formattedTimestamp
              ? isZh
                ? `确认日期：${formattedTimestamp}。我们的业务团队将尽快与您对接后续订单事宜。`
                : `Confirmed on ${formattedTimestamp}. Our team will follow up shortly with next steps.`
              : isZh
                ? "我们的业务团队已收到您的确认，并将尽快与您对接后续订单事宜。"
                : "Our team has recorded your acceptance and will follow up shortly."}
          </p>
        </div>
      </div>
    );
  }

  if (normalized === "rejected") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-xs text-destructive"
      >
        <XCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-medium">
            {isZh ? "此报价单已被拒绝。" : "This quotation has been declined."}
          </p>
          <p className="mt-0.5 opacity-85">
            {formattedTimestamp
              ? isZh
                ? `处理日期：${formattedTimestamp}。如需重新询价，欢迎随时联系我们。`
                : `Recorded on ${formattedTimestamp}. Contact our team anytime if you need a revised quote.`
              : isZh
                ? "如需重新询价或调整方案，欢迎随时联系我们的业务团队。"
                : "Contact our team anytime if your requirements change and you need a new quote."}
          </p>
        </div>
      </div>
    );
  }

  if (expired) {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-200"
      >
        <AlertCircle
          className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400"
          aria-hidden="true"
        />
        <div>
          <p className="font-medium">
            {isZh ? "此报价单已过有效期。" : "This quotation has expired."}
          </p>
          <p className="mt-0.5 opacity-85">
            {isZh
              ? "线上确认操作已关闭。请联系我们的销售团队获取最新有效报价。"
              : "Online acceptance is closed. Please reach out to our sales team to request an updated quote."}
          </p>
        </div>
      </div>
    );
  }

  if (changeRequestSubmitted) {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-4 text-xs text-primary"
      >
        <MessageSquareDot
          className="mt-0.5 size-4 shrink-0 text-accent"
          aria-hidden="true"
        />
        <div>
          <p className="font-medium">
            {isZh
              ? "修改建议已发送给销售团队。"
              : "Your change request has been sent to our team."}
          </p>
          <p className="mt-0.5 text-secondary">
            {isZh
              ? "我们审核后会向您发送修订后的新版本报价单；您仍可直接接受当前版本或继续补充说明。"
              : "We will review your feedback and send a revised version if needed. You can still accept the current version or send additional notes."}
          </p>
        </div>
      </div>
    );
  }

  return null;
}