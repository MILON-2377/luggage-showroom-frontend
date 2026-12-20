"use client";

import { useAdminFaqManager } from "../hooks/useAdminFaqManager";
import { FaqConfirmDialog } from "./dialogs/FaqConfirmDialog";
import { FaqFormDialog } from "./editor/FaqFormDialog";
import { FaqFilterBar } from "./filters/FaqFilterBar";
import { FaqPagination } from "./table/FaqPagination";
import { FaqTable } from "./table/FaqTable";

export function FaqAdminWorkspace() {
  const manager = useAdminFaqManager();

  const isConfirmSubmitting =
    manager.confirmAction.type === "delete"
      ? manager.mutations.isDeleting
      : manager.confirmAction.type === "restore"
        ? manager.mutations.isRestoring
        : false;

  const isEditorSubmitting =
    manager.mutations.isCreating || manager.mutations.isUpdating;

  return (
    <section className="space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            FAQ Management
          </h1>
          <p className="text-sm text-slate-500">
            Manage bilingual FAQs, display ordering, publication status, and
            soft-deleted records.
          </p>
        </div>
      </header>

      {manager.isError && manager.errorMessage && (
        <div
          role="alert"
          className="rounded-md border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700"
        >
          {manager.errorMessage}
        </div>
      )}

      <FaqFilterBar
        search={manager.filters.search}
        language={manager.filters.language}
        category={manager.filters.category}
        statuses={manager.filters.statuses}
        includeDeleted={manager.filters.includeDeleted}
        categories={manager.categories}
        isFetching={manager.isFetching}
        onSearchChange={manager.setSearch}
        onLanguageChange={manager.changeLanguage}
        onCategoryChange={manager.changeCategory}
        onToggleStatus={manager.toggleStatus}
        onToggleIncludeDeleted={manager.toggleIncludeDeleted}
        onReset={manager.resetFilters}
        onCreateClick={manager.openCreate}
      />

      <FaqTable
        items={manager.items}
        isLoading={manager.isLoading}
        isMutating={manager.mutations.isMutating}
        onEdit={manager.openEdit}
        onDelete={manager.requestDelete}
        onRestore={manager.requestRestore}
      />

      <FaqPagination
        pagination={manager.pagination}
        onPageChange={manager.setPage}
        onPageSizeChange={manager.setPageSize}
      />

      <FaqFormDialog
        editor={manager.editor}
        categories={manager.categories}
        isSubmitting={isEditorSubmitting}
        serverError={manager.errorMessage}
        onClose={manager.closeEditor}
        onSubmit={manager.submitEditor}
      />

      <FaqConfirmDialog
        action={manager.confirmAction}
        isSubmitting={isConfirmSubmitting}
        serverError={manager.errorMessage}
        onClose={manager.closeConfirm}
        onConfirm={manager.executeConfirm}
      />
    </section>
  );
}