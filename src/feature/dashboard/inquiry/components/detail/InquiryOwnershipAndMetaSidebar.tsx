"use client";

import {
    Building2,
    Calendar,
    Globe,
    Mail,
    Phone,
    UserCheck,
    UserX,
} from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
    FormField,
    FormSection,
    FormSelect,
} from "@/src/feature/common/components/form";

import {
    INQUIRY_SOURCE_LABELS,
    INQUIRY_STATUSES,
    INQUIRY_STATUS_LABELS,
} from "../../constants/inquiry.constants";
import type {
    InquiryDetailAssigneeResponse,
    InquirySource,
    InquiryStatus,
} from "../../types/inquiry.types";
import { formatInquiryDateTime } from "../../utils/inquiry-detail.formatters.utils";

const STATUS_SELECT_OPTIONS = INQUIRY_STATUSES.map((status) => ({
    label: INQUIRY_STATUS_LABELS[status],
    value: status,
}));

type InquiryOwnershipAndMetaSidebarProps = {
    selectedStatus: InquiryStatus;
    assignee: InquiryDetailAssigneeResponse | null;
    assigneeInput: string;
    trimmedAssignee: string;
    isMutating: boolean;
    customerName: string;
    companyName: string | null;
    email: string;
    phone: string | null;
    country: string | null;
    source: InquirySource;
    createdAt: string;
    updatedAt: string;
    ipAddress: string | null;
    userAgent: string | null;
    onStatusChange: (status: InquiryStatus) => void;
    onAssigneeInputChange: (value: string) => void;
    onQuickAssign: () => Promise<void>;
    onUnassign: () => Promise<void>;
};

export function InquiryOwnershipAndMetaSidebar({
    selectedStatus,
    assignee,
    assigneeInput,
    trimmedAssignee,
    isMutating,
    customerName,
    companyName,
    email,
    phone,
    country,
    source,
    createdAt,
    updatedAt,
    ipAddress,
    userAgent,
    onStatusChange,
    onAssigneeInputChange,
    onQuickAssign,
    onUnassign,
}: InquiryOwnershipAndMetaSidebarProps) {
    return (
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
                                    onStatusChange(value as InquiryStatus);
                                }}
                                options={STATUS_SELECT_OPTIONS}
                            />
                        )}
                    </FormField>

                    <div className="border-t border-[var(--border)] pt-4">
                        <div className="mb-2 text-xs font-medium text-[var(--foreground)]">
                            Current Assignee
                        </div>

                        {assignee ? (
                            <div className="mb-3 flex items-center justify-between gap-2 rounded-lg border border-accent/35 bg-accent/10 px-3 py-2 text-xs">
                                <div className="min-w-0">
                                    <div className="truncate font-medium text-[var(--foreground)]">
                                        {assignee.email}
                                    </div>
                                    <div className="truncate font-mono text-[10px] text-accent">
                                        {assignee.admin_id}
                                    </div>
                                </div>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    disabled={isMutating}
                                    onClick={() => {
                                        void onUnassign();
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
                            hint="Click Assign to update owner immediately, or Save Changes to commit status and owner together"
                        >
                            {(fieldProps) => (
                                <div className="flex items-center gap-2">
                                    <Input
                                        {...fieldProps}
                                        value={assigneeInput}
                                        disabled={isMutating}
                                        onChange={(e) =>
                                            onAssigneeInputChange(e.target.value)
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
                                            void onQuickAssign();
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
                        <div className="font-medium">{customerName}</div>

                        {companyName && (
                            <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                                <Building2
                                    className="size-3.5 shrink-0"
                                    aria-hidden="true"
                                />
                                <span>{companyName}</span>
                            </div>
                        )}

                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                            <Mail
                                className="size-3.5 shrink-0"
                                aria-hidden="true"
                            />
                            <a
                                href={`mailto:${email}`}
                                className="text-accent hover:underline"
                            >
                                {email}
                            </a>
                        </div>

                        {phone && (
                            <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                                <Phone
                                    className="size-3.5 shrink-0"
                                    aria-hidden="true"
                                />
                                <span>{phone}</span>
                            </div>
                        )}

                        {country && (
                            <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                                <Globe
                                    className="size-3.5 shrink-0"
                                    aria-hidden="true"
                                />
                                <span>{country}</span>
                            </div>
                        )}

                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                            <Calendar
                                className="size-3.5 shrink-0"
                                aria-hidden="true"
                            />
                            <span>
                                Created {formatInquiryDateTime(createdAt)}
                            </span>
                        </div>
                    </div>

                    <div className="space-y-1.5 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
                        <div>
                            Source:{" "}
                            <span className="text-[var(--foreground)]">
                                {INQUIRY_SOURCE_LABELS[source]}
                            </span>
                        </div>
                        <div>
                            Updated:{" "}
                            <span className="text-[var(--foreground)]">
                                {formatInquiryDateTime(updatedAt)}
                            </span>
                        </div>
                        {ipAddress && (
                            <div className="font-mono">IP: {ipAddress}</div>
                        )}
                        {userAgent && (
                            <div className="line-clamp-2 break-all">
                                UA: {userAgent}
                            </div>
                        )}
                    </div>
                </div>
            </FormSection>
        </div>
    );
}