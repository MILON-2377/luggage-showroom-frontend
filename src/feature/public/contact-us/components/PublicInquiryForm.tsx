"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowUpRight } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { FormField, FormTextarea } from "@/src/feature/common/components/form";

import {
    usePublicInquiryAttachments,
    useSubmitPublicInquiryMutation,
} from "../hooks/usePublicInquiry";
import {
    publicInquiryFormSchema,
    type PublicInquiryItemFormValues,
} from "../schemas/inquiry.schema";
import type {
    CreatePublicInquiryResponse,
    PublicInquirySource,
} from "../types/inquiry.types";
import { parseInquiryQueryPrefill } from "../utils/inquiry-query";
import { InquiryAttachmentsSection } from "./InquiryAttachmentsSection";
import { InquiryItemsSection } from "./InquiryItemsSection";
import { InquirySuccessCard } from "./InquirySuccessCard";

type FieldErrors = Record<string, string>;

export function PublicInquiryForm() {
    const searchParams = useSearchParams();
    const initialPrefill = useMemo(
        () => parseInquiryQueryPrefill(searchParams),
        [searchParams],
    );

    const [customerName, setCustomerName] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [country, setCountry] = useState("");
    const [subject, setSubject] = useState(() => initialPrefill.subject);
    const [message, setMessage] = useState("");
    const [source, setSource] = useState<PublicInquirySource>(
        () => initialPrefill.source,
    );
    const [items, setItems] = useState<PublicInquiryItemFormValues[]>(
        () => initialPrefill.items,
    );
    const [website, setWebsite] = useState("");

    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [submittedResult, setSubmittedResult] =
        useState<CreatePublicInquiryResponse | null>(null);

    const {
        attachments,
        attachmentIds,
        isUploading,
        uploadError,
        clearUploadError,
        uploadFile,
        removeAttachment,
        resetAttachments,
    } = usePublicInquiryAttachments();

    const submitMutation = useSubmitPublicInquiryMutation();

    function clearFieldError(key: string) {
        setFieldErrors((prev) => {
            if (!prev[key]) return prev;
            const next = { ...prev };
            delete next[key];
            return next;
        });
    }

    function handleAddItem() {
        setItems((prev) => [
            ...prev,
            {
                product_id: null,
                product_variant_id: null,
                product_name: "",
                quantity: 1,
                target_price: "",
                currency: "USD",
            },
        ]);
    }

    function handleRemoveItem(index: number) {
        setItems((prev) => prev.filter((_, idx) => idx !== index));
    }

    function handleItemChange<K extends keyof PublicInquiryItemFormValues>(
        index: number,
        field: K,
        value: PublicInquiryItemFormValues[K],
    ) {
        setItems((prev) =>
            prev.map((item, idx) =>
                idx === index ? { ...item, [field]: value } : item,
            ),
        );
        clearFieldError(`items.${index}.${String(field)}`);
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (submitMutation.isPending || isUploading) return;

        setSubmitError(null);
        setFieldErrors({});

        const parsed = publicInquiryFormSchema.safeParse({
            customer_name: customerName,
            company_name: companyName || undefined,
            email,
            phone: phone || undefined,
            country: country || undefined,
            subject: subject || undefined,
            message,
            source,
            items,
            website: website || undefined,
        });

        if (!parsed.success) {
            const nextErrors: FieldErrors = {};
            for (const issue of parsed.error.issues) {
                const pathKey = issue.path.join(".");
                if (pathKey && !nextErrors[pathKey]) {
                    nextErrors[pathKey] = issue.message;
                }
            }
            setFieldErrors(nextErrors);
            setSubmitError(
                "Please review the highlighted fields before submitting.",
            );
            return;
        }

        const valid = parsed.data;

        try {
            const result = await submitMutation.mutateAsync({
                customer_name: valid.customer_name,
                company_name: valid.company_name || null,
                email: valid.email,
                phone: valid.phone || null,
                country: valid.country || null,
                subject: valid.subject || null,
                message: valid.message,
                source: valid.source,
                items: valid.items.map((item) => ({
                    product_id: item.product_id ?? null,
                    product_variant_id: item.product_variant_id ?? null,
                    product_name: item.product_name?.trim() || null,
                    quantity: item.quantity,
                    target_price: item.target_price ? item.target_price : null,
                    currency:
                        item.target_price && item.currency
                            ? item.currency
                            : null,
                })),
                attachment_ids: attachmentIds,
                website: valid.website || null,
            });

            setSubmittedResult(result);
        } catch (err) {
            setSubmitError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Unable to submit your inquiry right now. Please try again.",
            );
        }
    }

    function handleResetForNewInquiry() {
        setSubmittedResult(null);
        setSubmitError(null);
        setFieldErrors({});
        setSubject("");
        setMessage("");
        setItems([]);
        setSource("contact_form");
        resetAttachments();
    }

    if (submittedResult) {
        return (
            <InquirySuccessCard
                customerName={customerName}
                result={submittedResult}
                onReset={handleResetForNewInquiry}
            />
        );
    }

    return (
        <form
            onSubmit={(e) => {
                void handleSubmit(e);
            }}
            noValidate
            className="space-y-6 border border-border bg-surface p-6 sm:p-8"
        >
            <div className="hidden" aria-hidden="true">
                <label htmlFor="inquiry-website-field">Website</label>
                <input
                    id="inquiry-website-field"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                />
            </div>

            {submitError && (
                <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-400"
                >
                    <AlertCircle
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                    />
                    <span>{submitError}</span>
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                    label="Full Name"
                    required
                    error={fieldErrors.customer_name}
                >
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            value={customerName}
                            onChange={(e) => {
                                setCustomerName(e.target.value);
                                clearFieldError("customer_name");
                            }}
                            placeholder="e.g. Elena Vance"
                        />
                    )}
                </FormField>

                <FormField
                    label="Company / Brand"
                    error={fieldErrors.company_name}
                >
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            value={companyName}
                            onChange={(e) => {
                                setCompanyName(e.target.value);
                                clearFieldError("company_name");
                            }}
                            placeholder="e.g. Atelier Vance Ltd."
                        />
                    )}
                </FormField>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <FormField label="Work Email" required error={fieldErrors.email}>
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                clearFieldError("email");
                            }}
                            placeholder="name@company.com"
                        />
                    )}
                </FormField>

                <FormField label="Telephone / WhatsApp" error={fieldErrors.phone}>
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                                setPhone(e.target.value);
                                clearFieldError("phone");
                            }}
                            placeholder="+1 555 019 2834"
                        />
                    )}
                </FormField>

                <FormField label="Country / Region" error={fieldErrors.country}>
                    {(fieldProps) => (
                        <Input
                            {...fieldProps}
                            value={country}
                            onChange={(e) => {
                                setCountry(e.target.value);
                                clearFieldError("country");
                            }}
                            placeholder="e.g. United States"
                        />
                    )}
                </FormField>
            </div>

            <FormField label="Subject" error={fieldErrors.subject}>
                {(fieldProps) => (
                    <Input
                        {...fieldProps}
                        value={subject}
                        onChange={(e) => {
                            setSubject(e.target.value);
                            clearFieldError("subject");
                        }}
                        placeholder="OEM production, bulk pricing, custom samples..."
                    />
                )}
            </FormField>

            <FormField
                label="Project Details & Message"
                required
                hint={`${message.length} / 5000`}
                error={fieldErrors.message}
            >
                {(fieldProps) => (
                    <FormTextarea
                        {...fieldProps}
                        rows={5}
                        value={message}
                        onChange={(e) => {
                            setMessage(e.target.value);
                            clearFieldError("message");
                        }}
                        placeholder="Share estimated order quantities, target delivery timeline, material or customization requirements..."
                    />
                )}
            </FormField>

            <InquiryItemsSection
                items={items}
                fieldErrors={fieldErrors}
                onAddItem={handleAddItem}
                onRemoveItem={handleRemoveItem}
                onItemChange={handleItemChange}
            />

            <InquiryAttachmentsSection
                attachments={attachments}
                isUploading={isUploading}
                uploadError={uploadError}
                onClearError={clearUploadError}
                onUploadFile={uploadFile}
                onRemoveAttachment={removeAttachment}
            />

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <p className="text-[11px] text-secondary">
                    All inquiries are confidential and answered within one business day.
                </p>

                <Button
                    type="submit"
                    disabled={submitMutation.isPending || isUploading}
                    className="h-auto justify-between gap-8 rounded-none border border-primary bg-primary px-6 py-[15px] text-[11px] font-medium text-background hover:bg-primary/90"
                >
                    {submitMutation.isPending
                        ? "Submitting Inquiry..."
                        : "Send Inquiry"}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Button>
            </div>
        </form>
    );
}