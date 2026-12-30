// src/feature/dashboard/quotation/components/QuotationDetailView.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import { quotationApi } from "../../api/quotation.api";
import {
    useDeleteQuotationMutation,
    useQuotationDetailQuery,
    useQuotationVersionsQuery,
    useSendQuotationMutation,
} from "../../hooks/useQuotations";
import type { QuotationListItemResponse } from "../../types/quotation.types";
import {
    CancelQuotationDialog, ExtendValidityDialog,
    QuotationAccessTokensPanel,
    QuotationActivitiesPanel,
    QuotationDetailHeader,
    QuotationInquiryCard,
    QuotationVersionCard,
    QuotationVersionFormModal
} from "../index";

type QuotationDetailViewProps = {
    quotationId: string;
};

export function QuotationDetailView({ quotationId }: QuotationDetailViewProps) {
    const router = useRouter();

    const [versionModalMode, setVersionModalMode] = useState<
        "create" | "edit" | null
    >(null);
    const [isExtendOpen, setIsExtendOpen] = useState(false);
    const [isCancelOpen, setIsCancelOpen] = useState(false);
    const [downloadingVersionId, setDownloadingVersionId] = useState<
        string | null
    >(null);
    const [actionError, setActionError] = useState<string | null>(null);

    const detailQuery = useQuotationDetailQuery(quotationId);
    const versionsQuery = useQuotationVersionsQuery(quotationId);

    const sendMutation = useSendQuotationMutation(quotationId);
    const deleteMutation = useDeleteQuotationMutation();

    const isMutating = sendMutation.isPending || deleteMutation.isPending;

    async function handleSend() {
        setActionError(null);
        try {
            await sendMutation.mutateAsync();
        } catch (err) {
            setActionError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to send quotation.",
            );
        }
    }

    async function handleDelete() {
        setActionError(null);
        try {
            await deleteMutation.mutateAsync(quotationId);
            router.push("/dashboard/quotations");
        } catch (err) {
            setActionError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to delete quotation.",
            );
        }
    }

    async function handleDownloadPdf(versionId: string) {
        setActionError(null);
        setDownloadingVersionId(versionId);
        try {
            const blob = await quotationApi.getVersionPdfBlob(
                quotationId,
                versionId,
            );
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `quotation-${quotationId}-version-${versionId}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(url);
        } catch (err) {
            setActionError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to download PDF.",
            );
        } finally {
            setDownloadingVersionId(null);
        }
    }

    if (detailQuery.isLoading) {
        return <CatalogSkeleton variant="detail" rows={6} />;
    }

    if (detailQuery.isError || !detailQuery.data) {
        return (
            <CatalogErrorState
                error={detailQuery.error}
                fallbackMessage="Unable to load quotation details."
                onRetry={() => void detailQuery.refetch()}
                onBack={() => router.push("/dashboard/quotations")}
            />
        );
    }

    const quotation = detailQuery.data;
    const dialogTarget: QuotationListItemResponse = {
        quotation_id: quotation.quotation_id,
        quotation_number: quotation.quotation_number,
        status: quotation.status,
        inquiry_id: quotation.inquiry.inquiry_id,
        inquiry_number: quotation.inquiry.inquiry_number,
        customer_name: quotation.inquiry.customer_name,
        company_name: quotation.inquiry.company_name,
        valid_until: quotation.valid_until,
        current_version_number:
            quotation.current_version?.version_number ?? null,
        currency: quotation.current_version?.currency ?? null,
        total_amount: quotation.current_version?.total_amount ?? null,
        created_at: quotation.created_at,
        updated_at: quotation.updated_at,
        deleted_at: null,
    };

    const allVersions = versionsQuery.data?.versions ?? [];

    return (
        <div className="space-y-6">
            {actionError && (
                <CatalogErrorState
                    variant="banner"
                    error={actionError}
                    fallbackMessage={actionError}
                />
            )}

            <QuotationDetailHeader
                quotation={quotation}
                isMutating={isMutating}
                onSend={() => void handleSend()}
                onOpenCreateVersion={() => setVersionModalMode("create")}
                onOpenExtendValidity={() => setIsExtendOpen(true)}
                onOpenCancel={() => setIsCancelOpen(true)}
                onDelete={() => void handleDelete()}
            />

            <QuotationInquiryCard inquiry={quotation.inquiry} />

            <div className="space-y-4">
                <h2 className="text-sm font-semibold text-[var(--foreground)]">
                    Current Version
                </h2>

                {quotation.current_version ? (
                    <QuotationVersionCard
                        version={quotation.current_version}
                        isCurrent
                        isDownloadingPdf={
                            downloadingVersionId ===
                            quotation.current_version.version_id
                        }
                        onDownloadPdf={(vId) => void handleDownloadPdf(vId)}
                        onEditCurrent={() => setVersionModalMode("edit")}
                    />
                ) : (
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--muted-foreground)]">
                        No version created yet. Click &ldquo;New Version&rdquo; to add pricing and line items.
                    </div>
                )}
            </div>

            {allVersions.length > 1 && (
                <div className="space-y-4">
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Version History ({allVersions.length})
                    </h2>

                    {allVersions
                        .filter(
                            (v) =>
                                v.version_id !==
                                quotation.current_version?.version_id,
                        )
                        .map((version) => (
                            <QuotationVersionCard
                                key={version.version_id}
                                version={version}
                                isCurrent={false}
                                isDownloadingPdf={
                                    downloadingVersionId === version.version_id
                                }
                                onDownloadPdf={(vId) =>
                                    void handleDownloadPdf(vId)
                                }
                            />
                        ))}
                </div>
            )}

            <QuotationAccessTokensPanel quotationId={quotationId} />

            <QuotationActivitiesPanel quotationId={quotationId} />

            <QuotationVersionFormModal
                open={versionModalMode !== null}
                quotationId={quotationId}
                mode={versionModalMode ?? "create"}
                initialVersion={
                    versionModalMode === "edit"
                        ? quotation.current_version
                        : null
                }
                onClose={() => setVersionModalMode(null)}
            />

            <ExtendValidityDialog
                quotation={isExtendOpen ? dialogTarget : null}
                onClose={() => setIsExtendOpen(false)}
            />

            <CancelQuotationDialog
                quotation={isCancelOpen ? dialogTarget : null}
                onClose={() => setIsCancelOpen(false)}
            />
        </div>
    );
}