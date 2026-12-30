"use client";

import { Search } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
    FormCheckbox,
    FormField,
    FormSection,
    FormSelect,
} from "@/src/feature/common/components/form";

import {
    INQUIRY_ATTACHMENT_FILTER_OPTIONS,
    INQUIRY_SOURCE_FILTER_OPTIONS,
    INQUIRY_STATUS_FILTER_OPTIONS,
} from "../../constants/inquiry.constants";
import type { AttachmentFilterValue } from "../../hooks/useInquiriesListController";
import type {
    InquirySource,
    InquiryStatus,
} from "../../types/inquiry.types";

type InquiryFiltersFormProps = {
    searchInput: string;
    statusFilter: InquiryStatus | "";
    sourceFilter: InquirySource | "";
    assignedToFilter: string;
    attachmentsFilter: AttachmentFilterValue;
    createdFrom: string;
    createdTo: string;
    isUnassignedOnly: boolean;
    onSearchInputChange: (value: string) => void;
    onStatusFilterChange: (value: string) => void;
    onSourceFilterChange: (value: string) => void;
    onAssignedToFilterChange: (value: string) => void;
    onAttachmentsFilterChange: (value: string) => void;
    onCreatedFromChange: (value: string) => void;
    onCreatedToChange: (value: string) => void;
    onUnassignedOnlyChange: (checked: boolean) => void;
    onSubmit: (e: React.FormEvent) => void;
    onReset: () => void;
};

export function InquiryFiltersForm({
    searchInput,
    statusFilter,
    sourceFilter,
    assignedToFilter,
    attachmentsFilter,
    createdFrom,
    createdTo,
    isUnassignedOnly,
    onSearchInputChange,
    onStatusFilterChange,
    onSourceFilterChange,
    onAssignedToFilterChange,
    onAttachmentsFilterChange,
    onCreatedFromChange,
    onCreatedToChange,
    onUnassignedOnlyChange,
    onSubmit,
    onReset,
}: InquiryFiltersFormProps) {
    return (
        <form onSubmit={onSubmit}>
            <FormSection
                title="Filter Inquiries"
                description="Narrow inquiries by keyword, status, source, assignee, attachments, or date range."
                action={
                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={onReset}
                        >
                            Reset
                        </Button>
                        <Button
                            type="submit"
                            variant="outline"
                            size="sm"
                            className="border-[#e2c387]/50 bg-[#e2c387]/15 text-[#e2c387] hover:bg-[#e2c387]/25"
                        >
                            Apply Filters
                        </Button>
                    </div>
                }
            >
                <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <FormField
                            label="Search"
                            className="sm:col-span-2"
                        >
                            {(fieldProps) => (
                                <div className="relative">
                                    <Search
                                        className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
                                        aria-hidden="true"
                                    />
                                    <Input
                                        {...fieldProps}
                                        value={searchInput}
                                        onChange={(e) =>
                                            onSearchInputChange(e.target.value)
                                        }
                                        placeholder="Inquiry #, customer, company, email, or subject..."
                                        className="pl-8"
                                    />
                                </div>
                            )}
                        </FormField>

                        <FormField label="Status">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={statusFilter}
                                    onChange={onStatusFilterChange}
                                    options={INQUIRY_STATUS_FILTER_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Source">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={sourceFilter}
                                    onChange={onSourceFilterChange}
                                    options={INQUIRY_SOURCE_FILTER_OPTIONS}
                                />
                            )}
                        </FormField>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        <FormField label="Assignee Admin UUID">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    value={assignedToFilter}
                                    disabled={isUnassignedOnly}
                                    onChange={(e) =>
                                        onAssignedToFilterChange(e.target.value)
                                    }
                                    placeholder="Enter Admin UUID..."
                                />
                            )}
                        </FormField>

                        <FormField label="Attachments">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={attachmentsFilter}
                                    onChange={onAttachmentsFilterChange}
                                    options={INQUIRY_ATTACHMENT_FILTER_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Created From">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    type="date"
                                    value={createdFrom}
                                    onChange={(e) =>
                                        onCreatedFromChange(e.target.value)
                                    }
                                />
                            )}
                        </FormField>

                        <FormField label="Created To">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    type="date"
                                    value={createdTo}
                                    onChange={(e) =>
                                        onCreatedToChange(e.target.value)
                                    }
                                />
                            )}
                        </FormField>

                        <div className="flex items-end">
                            <FormCheckbox
                                label="Unassigned Only"
                                description="Show inquiries without an owner"
                                checked={isUnassignedOnly}
                                onChange={onUnassignedOnlyChange}
                            />
                        </div>
                    </div>
                </div>
            </FormSection>
        </form>
    );
}