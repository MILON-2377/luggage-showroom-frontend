"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { FormActions } from "@/src/feature/common/components/form";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { useInquiryDetailController } from "../../hooks/useInquiryDetailController";
import { InquiryDetailHeader } from "./InquiryDetailHeader";
import { InquiryItemsAndAttachmentsSection } from "./InquiryItemsAndAttachmentsSection";
import { InquiryOwnershipAndMetaSidebar } from "./InquiryOwnershipAndMetaSidebar";

type InquiryDetailViewProps = {
    inquiryId: string;
};

export function InquiryDetailView({ inquiryId }: InquiryDetailViewProps) {
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
        isMutating,
        feedbackError,
        feedbackSuccess,
        ownership,
        form,
        lifecycle,
    } = useInquiryDetailController(inquiryId);

    if (isLoading) {
        return <CatalogSkeleton variant="form" rows={6} />;
    }

    if (isError || !data) {
        return (
            <div className="space-y-4">
                <Link href="/dashboard/inquiries">
                    <Button type="button" variant="ghost" size="sm">
                        <ArrowLeft className="mr-1.5 size-4" aria-hidden="true" />
                        Back to Inquiries
                    </Button>
                </Link>
                <CatalogErrorState
                    error={error}
                    fallbackMessage="Unable to load inquiry details."
                    onRetry={() => {
                        void refetch();
                    }}
                />
            </div>
        );
    }

    const resolvedInquiryId = data.inquiry_id || inquiryId;

    return (
        <form
            onSubmit={(e) => {
                void form.onSubmit(e);
            }}
            className="space-y-6"
        >
            <InquiryDetailHeader
                inquiryId={resolvedInquiryId}
                inquiryNumber={data.inquiry_number}
                subject={data.subject}
                status={data.status}
                isMutating={isMutating}
                onRestore={lifecycle.onRestore}
                onDelete={lifecycle.onDelete}
            />

            {feedbackError && (
                <CatalogErrorState
                    variant="banner"
                    error={feedbackError}
                    fallbackMessage={feedbackError}
                />
            )}

            {feedbackSuccess && (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                    {feedbackSuccess}
                </div>
            )}

            <div className="grid gap-6 lg:grid-cols-3">
                <InquiryItemsAndAttachmentsSection
                    inquiryId={resolvedInquiryId}
                    source={data.source}
                    message={data.message}
                    items={data.items}
                    attachments={data.attachments}
                />

                <InquiryOwnershipAndMetaSidebar
                    selectedStatus={ownership.selectedStatus}
                    assignee={data.assignee}
                    assigneeInput={ownership.assigneeInput}
                    trimmedAssignee={ownership.trimmedAssignee}
                    isMutating={isMutating}
                    customerName={data.customer_name}
                    companyName={data.company_name}
                    email={data.email}
                    phone={data.phone}
                    country={data.country}
                    source={data.source}
                    createdAt={data.created_at}
                    updatedAt={data.updated_at}
                    ipAddress={data.ip_address}
                    userAgent={data.user_agent}
                    onStatusChange={ownership.onStatusChange}
                    onAssigneeInputChange={ownership.onAssigneeInputChange}
                    onQuickAssign={ownership.onQuickAssign}
                    onUnassign={ownership.onUnassign}
                />
            </div>

            {form.hasUnsavedChanges && (
                <FormActions
                    submitLabel="Save Changes"
                    isSubmitting={isMutating}
                    onCancel={form.onDiscard}
                    cancelLabel="Discard"
                    statusText="Unsaved changes to status or assignee"
                />
            )}
        </form>
    );
}