"use client";

import type { FaqLanguage, FaqRecordStatus } from "../../types/faq.types";
import { FAQ_STATUS_VALUES } from "../../schemas/faq.schema";

export interface FaqFilterBarProps {
  search: string;
  language: FaqLanguage | undefined;
  category: string | undefined;
  statuses: FaqRecordStatus[];
  includeDeleted: boolean;
  categories: string[];
  isFetching: boolean;
  onSearchChange: (value: string) => void;
  onLanguageChange: (value: FaqLanguage | undefined) => void;
  onCategoryChange: (value: string | undefined) => void;
  onToggleStatus: (status: FaqRecordStatus) => void;
  onToggleIncludeDeleted: (next: boolean) => void;
  onReset: () => void;
  onCreateClick: () => void;
}

const STATUS_LABELS: Record<FaqRecordStatus, string> = {
  draft: "Draft",
  published: "Published",
  archived: "Archived",
};

export function FaqFilterBar({
  search,
  language,
  category,
  statuses,
  includeDeleted,
  categories,
  isFetching,
  onSearchChange,
  onLanguageChange,
  onCategoryChange,
  onToggleStatus,
  onToggleIncludeDeleted,
  onReset,
  onCreateClick,
}: FaqFilterBarProps) {
  const hasActiveFilters =
    Boolean(search.trim()) ||
    Boolean(language) ||
    Boolean(category) ||
    statuses.length > 0 ||
    includeDeleted;

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search questions or answers..."
            maxLength={150}
            aria-label="Search FAQs"
            className="min-w-[220px] flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-slate-900"
          />

          <select
            value={language ?? ""}
            onChange={(e) =>
              onLanguageChange(
                e.target.value ? (e.target.value as FaqLanguage) : undefined,
              )
            }
            aria-label="Filter by language"
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-slate-900"
          >
            <option value="">All languages</option>
            <option value="en">English (en)</option>
            <option value="zh">Chinese (zh)</option>
          </select>

          <select
            value={category ?? ""}
            onChange={(e) =>
              onCategoryChange(e.target.value || undefined)
            }
            aria-label="Filter by category"
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-slate-900"
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onCreateClick}
          className="rounded-md bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-slate-800"
        >
          New FAQ
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Status:</span>
          {FAQ_STATUS_VALUES.map((status) => {
            const active = statuses.includes(status);
            return (
              <button
                key={status}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleStatus(status)}
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium transition ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {STATUS_LABELS[status]}
              </button>
            );
          })}

          <label className="ml-2 inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={includeDeleted}
              onChange={(e) => onToggleIncludeDeleted(e.target.checked)}
              className="rounded border-slate-300"
            />
            Include deleted
          </label>
        </div>

        <div className="flex items-center gap-3">
          {isFetching && (
            <span className="text-xs text-slate-400">Updating…</span>
          )}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="text-xs font-medium text-slate-600 underline hover:text-slate-900"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}