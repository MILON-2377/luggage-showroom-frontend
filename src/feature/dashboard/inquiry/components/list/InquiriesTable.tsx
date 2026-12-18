"use client";

import type {
    InquiryListItemResponse,
    InquiryStatus,
    PaginationMetadata,
} from "../../types/inquiry.types";
import { InquiriesPagination } from "./InquiriesPagination";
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
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] md:overflow-visible">
                <table className="w-full border-collapse text-left text-xs">
                    <thead>
                        <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                            <th className="px-4 py-3 font-medium">Inquiry #</th>
                            <th className="px-4 py-3 font-medium">Customer</th>
                            <th className="px-4 py-3 font-medium">
                                Subject &amp; Meta
                            </th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 font-medium">Assignee</th>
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
                <InquiriesPagination
                    pagination={pagination}
                    isFetching={isFetching}
                    onPageChange={onPageChange}
                />
            )}
        </div>
    );
}