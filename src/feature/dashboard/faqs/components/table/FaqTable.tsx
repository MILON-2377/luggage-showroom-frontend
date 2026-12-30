"use client";

import type { FaqItem } from "../../types/faq.types";
import { FaqRowActions } from "./FaqRowActions";
import { FaqStatusBadge } from "./FaqStatusBadge";

export interface FaqTableProps {
    items: FaqItem[];
    isLoading: boolean;
    isMutating: boolean;
    onEdit: (faq: FaqItem) => void;
    onPublish: (faq: FaqItem) => void;
    onArchive: (faq: FaqItem) => void;
    onDelete: (faq: FaqItem) => void;
    onRestore: (faq: FaqItem) => void;
}

export function FaqTable({
    items,
    isLoading,
    isMutating,
    onEdit,
    onPublish,
    onArchive,
    onDelete,
    onRestore,
}: FaqTableProps) {
    if (isLoading && items.length === 0) {
        return (
            <div className="flex h-full items-center justify-center rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Loading FAQs…
            </div>
        );
    }

    if (!isLoading && items.length === 0) {
        return (
            <div className="flex h-full items-center justify-center rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                No FAQs match the current filters.
            </div>
        );
    }

    return (
        <div className="h-full overflow-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-sm">
                <thead className="sticky top-0 z-10 border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                        <th className="px-4 py-3">Order</th>
                        <th className="px-4 py-3">Question</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Lang</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {items.map((faq) => {
                        const isDeleted = faq.deleted_at !== null;
                        return (
                            <tr
                                key={faq.faq_id}
                                className={isDeleted ? "bg-rose-50/30 text-slate-500" : "hover:bg-slate-50/70"}
                            >
                                <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-600">
                                    {faq.display_order}
                                </td>
                                <td className="max-w-md px-4 py-3">
                                    <div className="font-medium text-slate-900">{faq.question}</div>
                                    <div className="line-clamp-1 text-xs text-slate-500">
                                        {faq.answer}
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                                    {faq.category}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 uppercase text-xs font-medium text-slate-600">
                                    {faq.language}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3">
                                    <FaqStatusBadge status={faq.status} isDeleted={isDeleted} />
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                    <FaqRowActions
                                        faq={faq}
                                        disabled={isMutating}
                                        onEdit={onEdit}
                                        onPublish={onPublish}
                                        onArchive={onArchive}
                                        onDelete={onDelete}
                                        onRestore={onRestore}
                                    />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}