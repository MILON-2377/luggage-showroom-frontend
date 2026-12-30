"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { useLanguage } from "@/src/providers";

import type { ActionMutationState } from "../../hooks/useQuotationActions";
import type { QuotationChangeRequestFormValues } from "../../schemas/quotation.schema";
import QuotationModalShell from "./QuotationModalShell";

interface ChangeRequestDialogProps {
  open: boolean;
  quotationNumber: string;
  mutation: ActionMutationState;
  onClose: () => void;
  onSubmit: (values: QuotationChangeRequestFormValues) => Promise<void>;
}

export default function ChangeRequestDialog({
  open,
  quotationNumber,
  mutation,
  onClose,
  onSubmit,
}: ChangeRequestDialogProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit({
      requested_by_name: name,
      requested_by_email: email,
      message,
    });
  }

  return (
    <QuotationModalShell
      open={open}
      onClose={onClose}
      title={isZh ? "提交报价修改建议" : "Request Quotation Changes"}
      description={
        isZh
          ? `针对报价单 ${quotationNumber} 提交数量、规格、价格或交期调整需求。`
          : `Request updates to quantities, specifications, pricing, or terms for quotation ${quotationNumber}.`
      }
    >
      <form onSubmit={handleFormSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="change-name" className="text-xs">
            {isZh ? "您的姓名 *" : "Full Name *"}
          </Label>
          <Input
            id="change-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isZh ? "请输入您的姓名" : "Jane Doe"}
            disabled={mutation.isSubmitting}
          />
          {mutation.fieldErrors.requested_by_name && (
            <p className="text-[11px] text-destructive">
              {mutation.fieldErrors.requested_by_name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="change-email" className="text-xs">
            {isZh ? "电子邮箱 *" : "Work Email *"}
          </Label>
          <Input
            id="change-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="buyer@company.com"
            disabled={mutation.isSubmitting}
          />
          {mutation.fieldErrors.requested_by_email && (
            <p className="text-[11px] text-destructive">
              {mutation.fieldErrors.requested_by_email}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="change-message" className="text-xs">
            {isZh ? "修改需求说明 *" : "Requested Changes *"}
          </Label>
          <Textarea
            id="change-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              isZh
                ? "请详细描述您需要调整的产品数量、定制规格或交付条款..."
                : "Describe the quantity updates, material changes, or delivery terms you need..."
            }
            disabled={mutation.isSubmitting}
          />
          {mutation.fieldErrors.message && (
            <p className="text-[11px] text-destructive">
              {mutation.fieldErrors.message}
            </p>
          )}
        </div>

        {mutation.error && (
          <p className="text-xs text-destructive" role="alert">
            {mutation.error}
          </p>
        )}

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="ghost"
            disabled={mutation.isSubmitting}
            onClick={onClose}
            className="rounded-xl text-xs"
          >
            {isZh ? "取消" : "Cancel"}
          </Button>
          <Button
            type="submit"
            disabled={mutation.isSubmitting}
            className="gap-1.5 rounded-xl text-xs"
          >
            {mutation.isSubmitting && (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            )}
            <span>{isZh ? "发送修改请求" : "Send Request"}</span>
          </Button>
        </div>
      </form>
    </QuotationModalShell>
  );
}