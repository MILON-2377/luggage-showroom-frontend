"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Building2,
    Calendar,
    Globe,
    Mail,
    Phone,
    RotateCcw,
    Trash2,
    UserCheck,
    UserX,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
    FormActions,
    FormField,
    FormSection,
    FormSelect,
} from "@/src/feature/common/components/form";
import {
    CatalogErrorState,
    CatalogSkeleton,
} from "@/src/feature/dashboard/catalog/components/shared";

import {
    INQUIRY_SOURCE_LABELS,
    INQUIRY_STATUSES,
    INQUIRY_STATUS_BADGE_CLASSES,
    INQUIRY_STATUS_LABELS,
} from "../constants/inquiry.constants";
import {
    useAssignInquiryMutation,
    useDeleteInquiryMutation,
    useInquiryDetailQuery,
    useRestoreInquiryMutation,
    useUpdateInquiryStatusMutation,
} from "../hooks/useInquiries";
import type { InquiryStatus } from "../types/inquiry.types";

type InquiryDetailViewProps = {
    inquiryId: string;
};

const STATUS_SELECT_OPTIONS = INQUIRY_STATUSES.map((status) => ({
    label: INQUIRY_STATUS_LABELS[status],
    value: status,
}));

function formatDateTime(iso: string): string {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function formatTargetPrice(
    price: string | number | null,
    currency: string | null,
): string {
    if (price === null || price === undefined || price === "") return "—";
    const numeric = Number(price);
    const formatted = Number.isFinite(numeric)
        ? numeric.toFixed(2)
        : String(price);
    return currency ? `${currency} ${formatted}` : formatted;
}

export function InquiryDetailView({ inquiryId }: InquiryDetailViewProps) {
    const router = useRouter();
    const { data, isLoading, isError, error, refetch } =
        useInquiryDetailQuery(inquiryId);

    const updateStatusMutation = useUpdateInquiryStatusMutation();
    const assignMutation = useAssignInquiryMutation();
    const deleteMutation = useDeleteInquiryMutation();
    const restoreMutation = useRestoreInquiryMutation();

    const [selectedStatus, setSelectedStatus] = useState<InquiryStatus>("new");
    const [assigneeInput, setAssigneeInput] = useState<string>("");
    const [feedbackError, setFeedbackError] = useState<string | null>(null);
    const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);

    useEffect(() => {
        if (!data) return;
        setSelectedStatus(data.status);
        setAssigneeInput(data.assignee?.admin_id ?? "");
    }, [data]);

    const isMutating =
        updateStatusMutation.isPending ||
        assignMutation.isPending ||
        deleteMutation.isPending ||
        restoreMutation.isPending;

    const currentAssigneeId = data?.assignee?.admin_id ?? "";
    const trimmedAssignee = assigneeInput.trim();
    const hasStatusChange = Boolean(data && selectedStatus !== data.status);
    const hasAssigneeChange = Boolean(
        data && trimmedAssignee !== currentAssigneeId,
    );
    const hasUnsavedChanges = hasStatusChange || hasAssigneeChange;

    async function persistChanges(
        nextStatus: InquiryStatus,
        nextAssigneeId: string | null,
        successMessage: string,
    ) {
        if (!data) return;
        setFeedbackError(null);
        setFeedbackSuccess(null);

        try {
            if (nextStatus !== data.status) {
                await updateStatusMutation.mutateAsync({
                    inquiryId,
                    payload: { status: nextStatus },
                });
            }

            if (nextAssigneeId !== (data.assignee?.admin_id ?? null)) {
                await assignMutation.mutateAsync({
                    inquiryId,
                    payload: { assigned_to: nextAssigneeId },
                });
            }

            setFeedbackSuccess(successMessage);
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to save inquiry changes.",
            );
        }
    }

    async function handleFormSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!data || !hasUnsavedChanges) return;
        await persistChanges(
            selectedStatus,
            trimmedAssignee || null,
            "Inquiry changes saved.",
        );
    }

    async function handleQuickAssign() {
        if (!data || !trimmedAssignee) return;
        await persistChanges(
            selectedStatus,
            trimmedAssignee,
            "Inquiry assignee updated.",
        );
    }

    async function handleUnassign() {
        if (!data) return;
        setAssigneeInput("");
        await persistChanges(
            selectedStatus,
            null,
            "Inquiry unassigned.",
        );
    }

    function handleDiscardChanges() {
        if (!data) return;
        setSelectedStatus(data.status);
        setAssigneeInput(data.assignee?.admin_id ?? "");
        setFeedbackError(null);
        setFeedbackSuccess(null);
    }

    async function handleDelete() {
        setFeedbackError(null);
        setFeedbackSuccess(null);

        try {
            await deleteMutation.mutateAsync(inquiryId);
            router.push("/dashboard/inquiries");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to delete inquiry.",
            );
        }
    }

    async function handleRestore() {
        setFeedbackError(null);
        setFeedbackSuccess(null);

        try {
            await restoreMutation.mutateAsync(inquiryId);
            setFeedbackSuccess("Inquiry restored.");
        } catch (err) {
            setFeedbackError(
                err instanceof Error && err.message.trim()
                    ? err.message
                    : "Failed to restore inquiry.",
            );
        }
    }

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

    return (
        <form
            onSubmit={(e) => {
                void handleFormSubmit(e);
            }}
            className="space-y-6"
        >
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                        <Link href="/dashboard/inquiries">
                            <Button type="button" variant="ghost" size="sm">
                                <ArrowLeft
                                    className="mr-1.5 size-4"
                                    aria-hidden="true"
                                />
                                Inquiries
                            </Button>
                        </Link>
                        <span className="font-mono text-sm font-semibold text-[#e2c387]">
                            {data.inquiry_number}
                        </span>
                        <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                                INQUIRY_STATUS_BADGE_CLASSES[data.status]
                            }`}
                        >
                            {INQUIRY_STATUS_LABELS[data.status]}
                        </span>
                    </div>
                    <h1 className="text-lg font-semibold text-[var(--foreground)]">
                        {data.subject || "Customer Inquiry"}
                    </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isMutating}
                        onClick={() => {
                            void handleRestore();
                        }}
                    >
                        <RotateCcw className="mr-1.5 size-3.5" aria-hidden="true" />
                        Restore
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isMutating}
                        onClick={() => {
                            void handleDelete();
                        }}
                        className="text-red-400 hover:text-red-300"
                    >
                        <Trash2 className="mr-1.5 size-3.5" aria-hidden="true" />
                        Delete
                    </Button>
                </div>
            </div>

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
                <div className="space-y-6 lg:col-span-2">
                    <FormSection
                        title="Customer Message"
                        description={`Submitted via ${INQUIRY_SOURCE_LABELS[data.source]}`}
                    >
                        <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--foreground)]">
                            {data.message}
                        </p>
                    </FormSection>

                    <FormSection
                        title="Requested Items"
                        badge={`${data.items.length} item${data.items.length === 1 ? "" : "s"}`}
                        description="Products, quantities, and target pricing included in this inquiry."
                    >
                        {data.items.length === 0 ? (
                            <p className="text-xs text-[var(--muted-foreground)]">
                                No specific product items attached to this inquiry.
                            </p>
                        ) : (
                            <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                                <table className="w-full border-collapse text-left text-xs">
                                    <thead>
                                        <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                                            <th className="px-3 py-2.5 font-medium">
                                                Product
                                            </th>
                                            <th className="px-3 py-2.5 font-medium">
                                                Code
                                            </th>
                                            <th className="px-3 py-2.5 font-medium">
                                                Qty
                                            </th>
                                            <th className="px-3 py-2.5 font-medium">
                                                Target Price
                                            </th>
                                            <th className="px-3 py-2.5 font-medium">
                                                Specifications
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[var(--border)]">
                                        {data.items.map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-3 py-2.5 font-medium text-[var(--foreground)]">
                                                    {item.product_id ? (
                                                        <Link
                                                            href={`/dashboard/catalog/products/${item.product_id}/edit`}
                                                            className="text-[#e2c387] hover:underline"
                                                        >
                                                            {item.product_name}
                                                        </Link>
                                                    ) : (
                                                        item.product_name
                                                    )}
                                                </td>
                                                <td className="px-3 py-2.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                                                    {item.product_code || "—"}
                                                </td>
                                                <td className="px-3 py-2.5 text-[var(--foreground)]">
                                                    {item.quantity}
                                                </td>
                                                <td className="px-3 py-2.5 text-[var(--foreground)]">
                                                    {formatTargetPrice(
                                                        item.target_price,
                                                        item.currency,
                                                    )}
                                                </td>
                                                <td className="px-3 py-2.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                                                    {item.specifications &&
                                                    Object.keys(
                                                        item.specifications,
                                                    ).length > 0
                                                        ? JSON.stringify(
                                                              item.specifications,
                                                          )
                                                        : "—"}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </FormSection>

                    <FormSection
                        title="Attachments"
                        badge={`${data.attachments.length} file${data.attachments.length === 1 ? "" : "s"}`}
                        description="Supporting documents and reference files uploaded by the customer."
                    >
                        {data.attachments.length === 0 ? (
                            <p className="text-xs text-[var(--muted-foreground)]">
                                No files attached to this inquiry.
                            </p>
                        ) : (
                            <ul className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
                                {data.attachments.map((attachment) => (
                                    <li
                                        key={attachment.id}
                                        className="flex items-center justify-between px-3 py-2.5 text-xs"
                                    >
                                        <div>
                                            <div className="font-medium text-[var(--foreground)]">
                                                {attachment.file_name}
                                            </div>
                                            <div className="font-mono text-[11px] text-[var(--muted-foreground)]">
                                                Asset: {attachment.media_asset_id}
                                            </div>
                                        </div>
                                        <span className="text-[11px] text-[var(--muted-foreground)]">
                                            {formatDateTime(attachment.created_at)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </FormSection>
                </div>

                <div className="space-y-6">
                    <FormSection
                        title="Status & Ownership"
                        description="Update lead stage and assign an admin owner."
                    >
                        <div className="space-y-4">
                            <FormField label="Workflow Status" required>
                                {(fieldProps) => (
                                    <FormSelect
                                        {...fieldProps}
                                        value={selectedStatus}
                                        disabled={isMutating}
                                        onChange={(value) => {
                                            setSelectedStatus(
                                                value as InquiryStatus,
                                            );
                                        }}
                                        options={STATUS_SELECT_OPTIONS}
                                    />
                                )}
                            </FormField>

                            <div className="border-t border-[var(--border)] pt-4">
                                <div className="mb-2 text-xs font-medium text-[var(--foreground)]">
                                    Current Assignee
                                </div>

                                {data.assignee ? (
                                    <div className="mb-3 flex items-center justify-between gap-2 rounded-lg border border-[#e2c387]/35 bg-[#e2c387]/10 px-3 py-2 text-xs">
                                        <div className="min-w-0">
                                            <div className="truncate font-medium text-[var(--foreground)]">
                                                {data.assignee.email}
                                            </div>
                                            <div className="truncate font-mono text-[10px] text-[#e2c387]">
                                                {data.assignee.admin_id}
                                            </div>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            disabled={isMutating}
                                            onClick={() => {
                                                void handleUnassign();
                                            }}
                                            aria-label="Unassign inquiry"
                                        >
                                            <UserX
                                                className="size-3.5"
                                                aria-hidden="true"
                                            />
                                        </Button>
                                    </div>
                                ) : (
                                    <p className="mb-3 text-xs text-[var(--muted-foreground)]">
                                        Unassigned
                                    </p>
                                )}

                                <FormField
                                    label="Assignee Admin UUID"
                                    hint="Clear to unassign"
                                >
                                    {(fieldProps) => (
                                        <div className="flex items-center gap-2">
                                            <Input
                                                {...fieldProps}
                                                value={assigneeInput}
                                                disabled={isMutating}
                                                onChange={(e) =>
                                                    setAssigneeInput(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Admin UUID..."
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                disabled={
                                                    isMutating || !trimmedAssignee
                                                }
                                                onClick={() => {
                                                    void handleQuickAssign();
                                                }}
                                            >
                                                <UserCheck
                                                    className="mr-1.5 size-3.5"
                                                    aria-hidden="true"
                                                />
                                                Assign
                                            </Button>
                                        </div>
                                    )}
                                </FormField>
                            </div>
                        </div>
                    </FormSection>

                    <FormSection
                        title="Customer & Metadata"
                        description="Contact details and request telemetry."
                    >
                        <div className="space-y-4 text-xs">
                            <div className="space-y-2.5 text-[var(--foreground)]">
                                <div className="font-medium">
                                    {data.customer_name}
                                </div>

                                {data.company_name && (
                                    <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                                        <Building2
                                            className="size-3.5 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>{data.company_name}</span>
                                    </div>
                                )}

                                <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                                    <Mail
                                        className="size-3.5 shrink-0"
                                        aria-hidden="true"
                                    />
                                    <a
                                        href={`mailto:${data.email}`}
                                        className="text-[#e2c387] hover:underline"
                                    >
                                        {data.email}
                                    </a>
                                </div>

                                {data.phone && (
                                    <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                                        <Phone
                                            className="size-3.5 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>{data.phone}</span>
                                    </div>
                                )}

                                {data.country && (
                                    <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                                        <Globe
                                            className="size-3.5 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>{data.country}</span>
                                    </div>
                                )}

                                <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                                    <Calendar
                                        className="size-3.5 shrink-0"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        Created {formatDateTime(data.created_at)}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-1.5 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
                                <div>
                                    Source:{" "}
                                    <span className="text-[var(--foreground)]">
                                        {INQUIRY_SOURCE_LABELS[data.source]}
                                    </span>
                                </div>
                                <div>
                                    Updated:{" "}
                                    <span className="text-[var(--foreground)]">
                                        {formatDateTime(data.updated_at)}
                                    </span>
                                </div>
                                {data.ip_address && (
                                    <div className="font-mono">
                                        IP: {data.ip_address}
                                    </div>
                                )}
                                {data.user_agent && (
                                    <div className="line-clamp-2 break-all">
                                        UA: {data.user_agent}
                                    </div>
                                )}
                            </div>
                        </div>
                    </FormSection>
                </div>
            </div>

            {hasUnsavedChanges && (
                <FormActions
                    submitLabel="Save Changes"
                    isSubmitting={isMutating}
                    onCancel={handleDiscardChanges}
                    cancelLabel="Discard"
                    statusText="Unsaved changes to status or assignee"
                />
            )}
        </form>
    );
}