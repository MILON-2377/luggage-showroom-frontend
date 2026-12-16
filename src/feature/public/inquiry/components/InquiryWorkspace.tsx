"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ShoppingBag } from "lucide-react";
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
import InquiryContactSection from "./form/InquiryContactSection";
import InquiryMessageSection from "./form/InquiryMessageSection";
import InquirySubmitBar from "./form/InquirySubmitBar";
import InquirySelectionGallery from "./presentation/InquirySelectionGallery";
import InquiryConciergePanel from "./presentation/InquiryConciergePanel";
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
    <InquiryPageLayout headerAction={<span className="inline-flex items-center gap-2 rounded-full border border-[#bc986a] bg-[#fffcf6]/70 px-4 py-2 text-xs text-[#6e1d29]"><ShoppingBag className="size-4" aria-hidden="true" />{isZh ? "询盘清单" : "Inquiry basket"}<span className="rounded-full bg-[#751327] px-2.5 py-1 text-[#fff1dc]">{items.length}</span></span>}>
      <form onSubmit={handleFormSubmit} noValidate className="space-y-8">
        <InquirySelectionGallery fieldErrors={fieldErrors} />

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5 rounded-[24px] border border-[#d3b99a] bg-[#fffaf3]/65 p-5 shadow-[0_12px_30px_-20px_#78543866,inset_0_1px_0_#fff] sm:p-7">
        <section className="space-y-5">
          <div>
            <h2 className="font-serif text-xl font-normal text-primary sm:text-2xl">
              {isZh ? "采购需求与附件" : "Requirements & attachments"}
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

        <section className="mt-8 space-y-5 border-t border-[#d3b99a]/60 pt-7">
          <div>
            <h2 className="font-serif text-xl font-normal text-primary sm:text-2xl">
              {isZh ? "买家联系方式" : "Buyer contact information"}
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

        </div>
        <InquiryConciergePanel readyAttachmentCount={confirmedAttachmentIds.length} />
        </div>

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
