"use client";

import { Button } from "@/src/components/ui/button";

import type {
    PaginationMetadata,
    QuotationListItemResponse,
} from "../../types/quotation.types";
import { QuotationRow } from "../index";

type QuotationsTableProps = {
    items: QuotationListItemResponse[];
    pagination: PaginationMetadata | undefined;
    isFetching: boolean;
    isMutating: boolean;
    activeActionKey: string | null;
    onPageChange: (nextPage: number) => void;
    onSend: (quotationId: string) => void;
    onExtendValidity: (item: QuotationListItemResponse) => void;
    onCancel: (item: QuotationListItemResponse) => void;
    onDelete: (quotationId: string) => void;
    onRestore: (quotationId: string) => void;
};

export function QuotationsTable({
    items,
    pagination,
    isFetching,
    isMutating,
    activeActionKey,
    onPageChange,
    onSend,
    onExtendValidity,
    onCancel,
    onDelete,
    onRestore,
}: QuotationsTableProps) {
    return (
        <div className="space-y-4">
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] md:overflow-visible">
                <table className="w-full border-collapse text-left text-xs">
                    <thead>
                        <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                            <th className="px-4 py-3 font-medium">Quotation #</th>
                            <th className="px-4 py-3 font-medium">
                                Customer &amp; Inquiry
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Amount &amp; Validity
                            </th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 text-right font-medium">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                        {items.map((item) => (
                            <QuotationRow
                                key={item.quotation_id}
                                item={item}
                                isMutating={isMutating}
                                activeActionKey={activeActionKey}
                                onSend={onSend}
                                onExtendValidity={onExtendValidity}
                                onCancel={onCancel}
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