"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { useLanguage } from "@/src/providers";

import type { ActionMutationState } from "../../hooks/useQuotationActions";
import type { RejectQuotationFormValues } from "../../schemas/quotation.schema";
import QuotationModalShell from "./QuotationModalShell";

interface RejectQuotationDialogProps {
  open: boolean;
  quotationNumber: string;
  mutation: ActionMutationState;
  onClose: () => void;
  onSubmit: (values: RejectQuotationFormValues) => Promise<void>;
}

export default function RejectQuotationDialog({
  open,
  quotationNumber,
  mutation,
  onClose,
  onSubmit,
}: RejectQuotationDialogProps) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");

  async function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSubmit({
      rejected_by_name: name,
      rejected_by_email: email,
      reason,
    });
  }

  return (
    <QuotationModalShell
      open={open}
      onClose={onClose}
      title={isZh ? "拒绝报价单" : "Decline Quotation"}
      description={
        isZh
          ? `确认拒绝报价单 ${quotationNumber}？如有需要，您也可以直接申请修改方案。`
          : `Decline quotation ${quotationNumber}? If you only need adjustments, consider requesting changes instead.`
      }
    >
      <form onSubmit={handleFormSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="reject-name" className="text-xs">
            {isZh ? "您的姓名 *" : "Full Name *"}
          </Label>
          <Input
            id="reject-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isZh ? "请输入您的姓名" : "Jane Doe"}
            disabled={mutation.isSubmitting}
          />
          {mutation.fieldErrors.rejected_by_name && (
            <p className="text-[11px] text-destructive">
              {mutation.fieldErrors.rejected_by_name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reject-email" className="text-xs">
            {isZh ? "电子邮箱 *" : "Work Email *"}
          </Label>
          <Input
            id="reject-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="buyer@company.com"
            disabled={mutation.isSubmitting}
          />
          {mutation.fieldErrors.rejected_by_email && (
            <p className="text-[11px] text-destructive">
              {mutation.fieldErrors.rejected_by_email}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reject-reason" className="text-xs">
            {isZh ? "拒绝原因（选填）" : "Reason (Optional)"}
          </Label>
          <Textarea
            id="reject-reason"
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={
              isZh
                ? "例如：预算调整、交期不符等"
                : "Optional feedback on pricing, lead time, or scope..."
            }
            disabled={mutation.isSubmitting}
          />
          {mutation.fieldErrors.reason && (
            <p className="text-[11px] text-destructive">
              {mutation.fieldErrors.reason}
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
            variant="destructive"
            disabled={mutation.isSubmitting}
            className="gap-1.5 rounded-xl text-xs"
          >
            {mutation.isSubmitting && (
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            )}
            <span>{isZh ? "确认拒绝" : "Confirm Decline"}</span>
          </Button>
        </div>
      </form>
    </QuotationModalShell>
  );
}