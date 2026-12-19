"use client";

import { Input } from "@/src/components/ui/input";
import {
    FormField,
    FormSection,
    FormSelect,
} from "@/src/feature/common/components/form";

const RATING_OPTIONS = [
    { label: "5 Stars", value: "5" },
    { label: "4 Stars", value: "4" },
    { label: "3 Stars", value: "3" },
    { label: "2 Stars", value: "2" },
    { label: "1 Star", value: "1" },
];

type ReviewContentFormSectionProps = {
    isMutating: boolean;
    values: {
        reviewerName: string;
        companyName: string;
        country: string;
        reviewerEmail: string;
        avatarMediaId: string;
        rating: number;
        title: string;
        message: string;
        displayOrder: number;
    };
    handlers: {
        onReviewerNameChange: (value: string) => void;
        onCompanyNameChange: (value: string) => void;
        onCountryChange: (value: string) => void;
        onReviewerEmailChange: (value: string) => void;
        onAvatarMediaIdChange: (value: string) => void;
        onRatingChange: (value: number) => void;
        onTitleChange: (value: string) => void;
        onMessageChange: (value: string) => void;
        onDisplayOrderChange: (value: number) => void;
    };
};

export function ReviewContentFormSection({
    isMutating,
    values,
    handlers,
}: ReviewContentFormSectionProps) {
    return (
        <div className="space-y-6 lg:col-span-2">
            <FormSection
                title="Review Content"
                description="Edit reviewer details, rating, display order, and review body."
            >
                <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField label="Reviewer Name" required>
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    value={values.reviewerName}
                                    disabled={isMutating}
                                    onChange={(e) =>
                                        handlers.onReviewerNameChange(
                                            e.target.value,
                                        )
                                    }
                                />
                            )}
                        </FormField>

                        <FormField label="Reviewer Email">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    type="email"
                                    value={values.reviewerEmail}
                                    disabled={isMutating}
                                    onChange={(e) =>
                                        handlers.onReviewerEmailChange(
                                            e.target.value,
                                        )
                                    }
                                />
                            )}
                        </FormField>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField label="Company Name">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    value={values.companyName}
                                    disabled={isMutating}
                                    onChange={(e) =>
                                        handlers.onCompanyNameChange(
                                            e.target.value,
                                        )
                                    }
                                />
                            )}
                        </FormField>

                        <FormField label="Country">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    value={values.country}
                                    disabled={isMutating}
                                    onChange={(e) =>
                                        handlers.onCountryChange(e.target.value)
                                    }
                                />
                            )}
                        </FormField>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <FormField label="Rating" required>
                            {(fieldProps) => (
                                <FormSelect
                                    {...fieldProps}
                                    value={String(values.rating)}
                                    disabled={isMutating}
                                    onChange={(val) =>
                                        handlers.onRatingChange(
                                            Number.parseInt(val, 10),
                                        )
                                    }
                                    options={RATING_OPTIONS}
                                />
                            )}
                        </FormField>

                        <FormField label="Display Order" required>
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    type="number"
                                    min={0}
                                    value={String(values.displayOrder)}
                                    disabled={isMutating}
                                    onChange={(e) => {
                                        const parsed = Number.parseInt(
                                            e.target.value,
                                            10,
                                        );
                                        handlers.onDisplayOrderChange(
                                            Number.isFinite(parsed) && parsed >= 0
                                                ? parsed
                                                : 0,
                                        );
                                    }}
                                />
                            )}
                        </FormField>

                        <FormField label="Avatar Media UUID">
                            {(fieldProps) => (
                                <Input
                                    {...fieldProps}
                                    value={values.avatarMediaId}
                                    disabled={isMutating}
                                    onChange={(e) =>
                                        handlers.onAvatarMediaIdChange(
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Optional UUID"
                                />
                            )}
                        </FormField>
                    </div>

                    <FormField label="Title">
                        {(fieldProps) => (
                            <Input
                                {...fieldProps}
                                value={values.title}
                                disabled={isMutating}
                                onChange={(e) =>
                                    handlers.onTitleChange(e.target.value)
                                }
                                placeholder="Review headline..."
                            />
                        )}
                    </FormField>

                    <FormField label="Message" required>
                        {(fieldProps) => (
                            <textarea
                                {...fieldProps}
                                rows={6}
                                value={values.message}
                                disabled={isMutating}
                                onChange={(e) =>
                                    handlers.onMessageChange(e.target.value)
                                }
                                className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus:outline-none"
                            />
                        )}
                    </FormField>
                </div>
            </FormSection>
        </div>
    );
}