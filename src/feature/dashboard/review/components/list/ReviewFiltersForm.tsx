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
    REVIEW_SORT_BY_OPTIONS,
    REVIEW_SORT_ORDER_OPTIONS,
    REVIEW_SOURCE_FILTER_OPTIONS,
    REVIEW_STATUS_FILTER_OPTIONS,
} from "../../constants/review.constants";
import type { FeaturedFilterValue } from "../../hooks/useReviewsListController";
import type {
    ReviewSource,
    ReviewSortBy,
    ReviewSortOrder,
    ReviewStatus,
} from "../../types/review.types";

const RATING_FILTER_OPTIONS = [
    { label: "All Ratings", value: "" },
    { label: "5 Stars", value: "5" },
    { label: "4 Stars", value: "4" },
    { label: "3 Stars", value: "3" },
    { label: "2 Stars", value: "2" },
    { label: "1 Star", value: "1" },
];

const FEATURED_FILTER_OPTIONS = [
    { label: "All Reviews", value: "" },
    { label: "Featured Only", value: "true" },
    { label: "Non-Featured", value: "false" },
];

type ReviewFiltersFormProps = {
    filters: {
        searchInput: string;
        statusFilter: ReviewStatus | "";
        sourceFilter: ReviewSource | "";
        ratingFilter: string;
        featuredFilter: FeaturedFilterValue;
        includeDeleted: boolean;
        createdFrom: string;
        createdTo: string;
        sortBy: ReviewSortBy;
        sortOrder: ReviewSortOrder;
    };
    handlers: {
        onSearchInputChange: (value: string) => void;
        onStatusFilterChange: (value: string) => void;
        onSourceFilterChange: (value: string) => void;
        onRatingFilterChange: (value: string) => void;
        onFeaturedFilterChange: (value: string) => void;
        onIncludeDeletedChange: (checked: boolean) => void;
        onCreatedFromChange: (value: string) => void;
        onCreatedToChange: (value: string) => void;
        onSortByChange: (value: string) => void;
        onSortOrderChange: (value: string) => void;
        onSubmit: (e: React.FormEvent) => void;
        onReset: () => void;
    };
};

export function ReviewFiltersForm({
    filters,
    handlers,
}: ReviewFiltersFormProps) {
    return (
        <form onSubmit={handlers.onSubmit}>
            <FormSection
                title="Filter Reviews"
                description="Narrow reviews by keyword, status, source, rating, featured flag, date range, or sort order."
                action={
                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handlers.onReset}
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
                                        value={filters.searchInput}
                                        onChange={(e) =>
                                            handlers.onSearchInputChange(
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Reviewer, company, email, title, or message..."
                                        className="pl-8"
                                    />
                                </div>
                            )}
                        </FormField>

                        <FormField label="Status">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={filters.statusFilter}
                                    onChange={handlers.onStatusFilterChange}
                                    options={REVIEW_STATUS_FILTER_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Source">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={filters.sourceFilter}
                                    onChange={handlers.onSourceFilterChange}
                                    options={REVIEW_SOURCE_FILTER_OPTIONS}
                                />
                            )}
                        </FormField>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                        <FormField label="Rating">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={filters.ratingFilter}
                                    onChange={handlers.onRatingFilterChange}
                                    options={RATING_FILTER_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Featured">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={filters.featuredFilter}
                                    onChange={handlers.onFeaturedFilterChange}
                                    options={FEATURED_FILTER_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Created From">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    type="date"
                                    value={filters.createdFrom}
                                    onChange={(e) =>
                                        handlers.onCreatedFromChange(
                                            e.target.value,
                                        )
                                    }
                                />
                            )}
                        </FormField>

                        <FormField label="Created To">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    type="date"
                                    value={filters.createdTo}
                                    onChange={(e) =>
                                        handlers.onCreatedToChange(
                                            e.target.value,
                                        )
                                    }
                                />
                            )}
                        </FormField>

                        <FormField label="Sort By">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={filters.sortBy}
                                    onChange={handlers.onSortByChange}
                                    options={REVIEW_SORT_BY_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Order">
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={filters.sortOrder}
                                    onChange={handlers.onSortOrderChange}
                                    options={REVIEW_SORT_ORDER_OPTIONS}
                                />
                            )}
                        </FormField>
                    </div>

                    <div className="flex items-center">
                        <FormCheckbox
                            label="Include Deleted"
                            description="Show soft-deleted reviews in results"
                            checked={filters.includeDeleted}
                            onChange={handlers.onIncludeDeletedChange}
                        />
                    </div>
                </div>
            </FormSection>
        </form>
    );
}