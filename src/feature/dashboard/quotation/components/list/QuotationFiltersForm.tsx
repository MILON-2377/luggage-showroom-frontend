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
    QUOTATION_SORT_BY_OPTIONS,
    QUOTATION_SORT_ORDER_OPTIONS,
    QUOTATION_STATUS_FILTER_OPTIONS,
} from "../../constants/quotation.constants";
import type {
    QuotationSortBy,
    QuotationStatus,
    SortOrder,
} from "../../types/quotation.types";

type QuotationFiltersFormProps = {
    searchInput: string;
    statusFilter: QuotationStatus | "";
    inquiryIdFilter: string;
    expiringDaysInput: string;
    createdFrom: string;
    createdTo: string;
    sortBy: QuotationSortBy;
    sortOrder: SortOrder;
    includeDeleted: boolean;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: QuotationStatus | "") => void;
    onInquiryIdChange: (value: string) => void;
    onExpiringDaysChange: (value: string) => void;
    onCreatedFromChange: (value: string) => void;
    onCreatedToChange: (value: string) => void;
    onSortByChange: (value: QuotationSortBy) => void;
    onSortOrderChange: (value: SortOrder) => void;
    onIncludeDeletedChange: (checked: boolean) => void;
    onSubmit: (e: React.FormEvent) => void;
    onReset: () => void;
};

export function QuotationFiltersForm({
    searchInput,
    statusFilter,
    inquiryIdFilter,
    expiringDaysInput,
    createdFrom,
    createdTo,
    sortBy,
    sortOrder,
    includeDeleted,
    onSearchChange,
    onStatusChange,
    onInquiryIdChange,
    onExpiringDaysChange,
    onCreatedFromChange,
    onCreatedToChange,
    onSortByChange,
    onSortOrderChange,
    onIncludeDeletedChange,
    onSubmit,
    onReset,
}: QuotationFiltersFormProps) {
    return (
        <form onSubmit={onSubmit}>
            <FormSection
                title="Filter Quotations"
                description="Filter by keyword, status, inquiry ID, expiration window, dates, or sort order."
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
                        <FormField label="Search" className="sm:col-span-2">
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
                                            onSearchChange(e.target.value)
                                        }
                                        placeholder="Quotation #, inquiry #, customer, or company..."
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
                                    onChange={(value) =>
                                        onStatusChange(value as QuotationStatus | "")
                                    }
                                    options={QUOTATION_STATUS_FILTER_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Inquiry UUID">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    value={inquiryIdFilter}
                                    onChange={(e) =>
                                        onInquiryIdChange(e.target.value)
                                    }
                                    placeholder="Filter by Inquiry UUID..."
                                    className="font-mono text-xs"
                                />
                            )}
                        </FormField>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                        <FormField label="Expiring Within (Days)">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    type="number"
                                    min={1}
                                    max={365}
                                    value={expiringDaysInput}
                                    onChange={(e) =>
                                        onExpiringDaysChange(e.target.value)
                                    }
                                    placeholder="1 - 365"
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

                        <FormField label="Sort By">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={sortBy}
                                    onChange={(value) =>
                                        onSortByChange(value as QuotationSortBy)
                                    }
                                    options={QUOTATION_SORT_BY_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Order">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={sortOrder}
                                    onChange={(value) =>
                                        onSortOrderChange(value as SortOrder)
                                    }
                                    options={QUOTATION_SORT_ORDER_OPTIONS}
                                />
                            )}
                        </FormField>

                        <div className="flex items-end">
                            <FormCheckbox
                                label="Include Deleted"
                                description="Show soft-deleted quotes"
                                checked={includeDeleted}
                                onChange={onIncludeDeletedChange}
                            />
                        </div>
                    </div>
                </div>
            </FormSection>
        </form>
    );
}