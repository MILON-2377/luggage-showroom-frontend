"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { useLanguage } from "@/src/providers";

import { useInquiryAttachments } from "../hooks/useInquiryAttachments";
import { useInquiryBasket } from "../hooks/useInquiryBasket";
import {
  useInquirySubmit,
  type InquiryContactDraft,
} from "../hooks/useInquirySubmit";
import InquiryPageLayout from "../layout/InquiryPageLayout";
import type { PublicInquirySource } from "../types/inquiry.types";
import InquiryAttachmentDropzone from "./attachments/InquiryAttachmentDropzone";
import InquiryAttachmentList from "./attachments/InquiryAttachmentList";
import InquiryBasketSummary from "./basket/InquiryBasketSummary";
import InquiryContactSection from "./form/InquiryContactSection";
import InquiryMessageSection from "./form/InquiryMessageSection";
import InquirySubmitBar from "./form/InquirySubmitBar";
import AddCustomItemCard from "./items/AddCustomItemCard";
import InquiryItemList from "./items/InquiryItemList";
import InquirySuccessReceipt from "./receipt/InquirySuccessReceipt";

const INITIAL_CONTACT: InquiryContactDraft = {
  customerName: "",
  companyName: "",
  email: "",
  phone: "",
  country: "",
  subject: "",
  message: "",
  website: "",
};

function deriveInitialSource(searchParams: URLSearchParams): PublicInquirySource {
  const paramSource = searchParams.get("source");
  const productId = searchParams.get("productId")?.trim() || "";
  return paramSource === "product_page" || Boolean(productId)
    ? "product_page"
    : "contact_form";
}

export default function InquiryWorkspace() {
  const { locale } = useLanguage();
  const isZh = locale === "zh";
  const searchParams = useSearchParams();
  const prefilledRef = useRef(false);

  const { items, addCatalogProduct, clearBasket } = useInquiryBasket();
  const {
    attachments,
    confirmedAttachmentIds,
    isUploading: isUploadingAttachments,
    hasFailedAttachments,
    selectionError,
    addFiles,
    retryAttachment,
    removeAttachment,
    clearAttachments,
  } = useInquiryAttachments();

  const {
    isSubmitting,
    submitError,
    fieldErrors,
    receipt,
    submit,
    clearErrors,
    resetReceipt,
  } = useInquirySubmit();

  const [contact, setContact] = useState<InquiryContactDraft>(INITIAL_CONTACT);
  const [source, setSource] = useState<PublicInquirySource>(() =>
    deriveInitialSource(searchParams),
  );

  useEffect(() => {
    if (prefilledRef.current) return;
    prefilledRef.current = true;

    const productId = searchParams.get("productId")?.trim() || "";
    const productVariantId = searchParams.get("productVariantId")?.trim() || null;
    const productName = searchParams.get("productName")?.trim() || "";
    const productCode = searchParams.get("productCode")?.trim() || null;
    const variantLabel = searchParams.get("variantLabel")?.trim() || null;
    const rawQty = Number(searchParams.get("quantity"));
    const quantity = Number.isFinite(rawQty) && rawQty >= 1 ? Math.floor(rawQty) : 1;

    if (productId && productName) {
      addCatalogProduct({
        productId,
        productName,
        productCode,
        productVariantId,
        variantLabel,
        quantity,
      });
    }
  }, [searchParams, addCatalogProduct]);

  const handleContactChange = useCallback(
    <K extends keyof InquiryContactDraft>(
      field: K,
      value: InquiryContactDraft[K],
    ) => {
      setContact((prev) => ({ ...prev, [field]: value }));
      clearErrors();
    },
    [clearErrors],
  );

  const handleFormSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      await submit({
        contact,
        source,
        items,
        attachmentIds: confirmedAttachmentIds,
        isUploadingAttachments,
        onSuccess: () => {
          clearBasket();
          clearAttachments();
          setContact(INITIAL_CONTACT);
        },
      });
    },
    [
      submit,
      contact,
      source,
      items,
      confirmedAttachmentIds,
      isUploadingAttachments,
      clearBasket,
      clearAttachments,
    ],
  );

  const handleStartNewInquiry = useCallback(() => {
    resetReceipt();
    setSource("contact_form");
  }, [resetReceipt]);

  if (receipt) {
    return (
      <InquiryPageLayout>
        <InquirySuccessReceipt
          receipt={receipt}
          onStartNewInquiry={handleStartNewInquiry}
        />
      </InquiryPageLayout>
    );
  }

  return (
    <InquiryPageLayout
      aside={
        <>
          <InquiryBasketSummary />
          <div className="rounded-2xl border border-border bg-surface/60 p-4 text-xs leading-6 text-secondary">
            <p className="font-medium text-primary">
              {isZh ? "报价响应说明" : "Quotation Turnaround"}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px]">
              <li>
                {isZh
                  ? "单次最多支持 50 款商品合并询价"
                  : "Combine up to 50 catalog or custom items in one inquiry"}
              </li>
              <li>
                {isZh
                  ? "支持上传最多 10 个技术包或参考图附件"
                  : "Attach up to 10 tech packs, size charts, or photos"}
              </li>
              <li>
                {isZh
                  ? "专属外贸顾问将在 24 小时内邮件回复"
                  : "Dedicated export specialists reply within 24 hours"}
              </li>
            </ul>
          </div>
        </>
      }
    >
      <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
        <section className="space-y-4 rounded-3xl border border-border bg-background p-5 sm:p-6">
          <div>
            <h2 className="font-serif text-xl font-normal text-primary sm:text-2xl">
              {isZh ? "1. 询盘商品清单" : "1. Inquiry Product List"}
            </h2>
            <p className="mt-1 text-xs text-secondary">
              {isZh
                ? "调整每款商品的采购数量、目标价格与定制规格参数。"
                : "Adjust quantities, target pricing, and custom specifications for each item."}
            </p>
          </div>

          <InquiryItemList fieldErrors={fieldErrors} />
          <AddCustomItemCard />
        </section>

        <section className="space-y-4 rounded-3xl border border-border bg-background p-5 sm:p-6">
          <div>
            <h2 className="font-serif text-xl font-normal text-primary sm:text-2xl">
              {isZh ? "2. 采购需求与附件" : "2. Requirements & Attachments"}
            </h2>
            <p className="mt-1 text-xs text-secondary">
              {isZh
                ? "补充交期、贸易条款说明，并上传参考样图或规格文件。"
                : "Include delivery timeline, trade terms, and attach design or specification files."}
            </p>
          </div>

          <InquiryMessageSection
            contact={contact}
            fieldErrors={fieldErrors}
            onChange={handleContactChange}
          />

          <InquiryAttachmentDropzone
            currentCount={attachments.length}
            selectionError={selectionError}
            onFilesSelected={addFiles}
          />

          <InquiryAttachmentList
            attachments={attachments}
            onRetry={retryAttachment}
            onRemove={removeAttachment}
          />
        </section>

        <section className="space-y-4 rounded-3xl border border-border bg-background p-5 sm:p-6">
          <div>
            <h2 className="font-serif text-xl font-normal text-primary sm:text-2xl">
              {isZh ? "3. 联系方式" : "3. Buyer Contact Information"}
            </h2>
            <p className="mt-1 text-xs text-secondary">
              {isZh
                ? "用于接收正式报价单与样品确认通知。"
                : "Where we should send your formal quotation and sample updates."}
            </p>
          </div>

          <InquiryContactSection
            contact={contact}
            fieldErrors={fieldErrors}
            onChange={handleContactChange}
          />
        </section>

        <InquirySubmitBar
          itemCount={items.length}
          confirmedAttachmentCount={confirmedAttachmentIds.length}
          isUploadingAttachments={isUploadingAttachments}
          hasFailedAttachments={hasFailedAttachments}
          isSubmitting={isSubmitting}
          submitError={submitError}
        />
      </form>
    </InquiryPageLayout>
  );
}