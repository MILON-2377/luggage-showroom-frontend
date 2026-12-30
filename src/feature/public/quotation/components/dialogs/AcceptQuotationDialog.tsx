"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useLanguage } from "@/src/providers";

import type { ActionMutationState } from "../../hooks/useQuotationActions";
import type { AcceptQuotationFormValues } from "../../schemas/quotation.schema";
import QuotationModalShell from "./QuotationModalShell";

interface AcceptQuotationDialogProps {
  open: boolean;
  quotationNumber: string;
  mutation: ActionMutationState;
  onClose: () => void;
  onSubmit: (values: AcceptQuotationFormValues) => Promise<void>;
}

export default function AcceptQuotationDialog({
  open,
  quotationNumber,
  mutation,
  onClose,
  onSubmit,
}: AcceptQuotationDialogProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit({
      accepted_by_name: name,
      accepted_by_email: email,
    });
  }

  return (
    <QuotationModalShell
      open={open}
      onClose={onClose}
      title={isZh ? "确认接受报价单" : "Accept Quotation"}
      description={
        isZh
          ? `您正在正式确认接受报价单 ${quotationNumber}。请填写您的姓名与电子邮箱以完成确认记录。`
          : `Confirm formal acceptance of quotation ${quotationNumber}. Please enter your name and email for audit confirmation.`
      }
    >
      <form onSubmit={handleFormSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="accept-name" className="text-xs">
            {isZh ? "确认人姓名 *" : "Full Name *"}
          </Label>
          <Input
            id="accept-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isZh ? "请输入您的姓名" : "Jane Doe"}
            disabled={mutation.isSubmitting}
          />
          {mutation.fieldErrors.accepted_by_name && (
            <p className="text-[11px] text-destructive">
              {mutation.fieldErrors.accepted_by_name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="accept-email" className="text-xs">
            {isZh ? "电子邮箱 *" : "Work Email *"}
          </Label>
          <Input
            id="accept-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="buyer@company.com"
            disabled={mutation.isSubmitting}
          />
          {mutation.fieldErrors.accepted_by_email && (
            <p className="text-[11px] text-destructive">
              {mutation.fieldErrors.accepted_by_email}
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
            <span>{isZh ? "确认接受" : "Confirm Acceptance"}</span>
          </Button>
        </div>
      </form>
    </QuotationModalShell>
  );
}