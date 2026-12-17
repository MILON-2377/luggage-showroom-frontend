"use client";

import { Button } from "@/src/components/ui/button";

import type {
    InquiryListItemResponse,
    InquiryStatus,
    PaginationMetadata,
} from "../../types/inquiry.types";
import { InquiryRow } from "./InquiryRow";

type InquiriesTableProps = {
    items: InquiryListItemResponse[];
    pagination?: PaginationMetadata;
    isFetching: boolean;
    isMutating: boolean;
    activeActionKey: string | null;
    onPageChange: (nextPage: number) => void;
    onUpdateStatus: (inquiryId: string, status: InquiryStatus) => void;
    onUnassign: (inquiryId: string) => void;
    onDelete: (inquiryId: string) => void;
    onRestore: (inquiryId: string) => void;
};

export function InquiriesTable({
    items,
    pagination,
    isFetching,
    isMutating,
    activeActionKey,
    onPageChange,
    onUpdateStatus,
    onUnassign,
    onDelete,
    onRestore,
}: InquiriesTableProps) {
    return (
        <div className="space-y-4">
            <div className="overflow-x-auto md:overflow-visible rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                <table className="w-full border-collapse text-left text-xs">
                    <thead>
                        <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                            <th className="px-4 py-3 font-medium">
                                Inquiry #
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Customer
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Subject &amp; Meta
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Status
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Assignee
                            </th>
                            <th className="px-4 py-3 text-right font-medium">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                        {items.map((item) => (
                            <InquiryRow
                                key={item.inquiry_id}
                                item={item}
                                isMutating={isMutating}
                                activeActionKey={activeActionKey}
                                onUpdateStatus={onUpdateStatus}
                                onUnassign={onUnassign}
                                onDelete={onDelete}
                                onRestore={onRestore}
                            />
                        ))}
                    </tbody>
                </table>
            </div>

            {pagination && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs">
                    <span className="text-[var(--muted-foreground)]">
                        Page {pagination.page} of{" "}
                        {Math.max(1, pagination.total_pages)} (
                        {pagination.total_items} total)
                    </span>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={!pagination.has_previous || isFetching}
                            onClick={() =>
                                onPageChange(Math.max(1, pagination.page - 1))
                            }
                        >
                            Previous
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={!pagination.has_next || isFetching}
                            onClick={() => onPageChange(pagination.page + 1)}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}