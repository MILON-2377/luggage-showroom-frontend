"use client";

import { useId, useState } from "react";

import type { EditorState } from "../../hooks/useAdminFaqManager";
import {
  FAQ_LANGUAGE_VALUES,
  FAQ_STATUS_VALUES,
  MAX_FAQ_ANSWER_LENGTH,
  MAX_FAQ_CATEGORY_LENGTH,
  MAX_FAQ_DISPLAY_ORDER,
  MAX_FAQ_QUESTION_LENGTH,
  faqUpsertSchema,
} from "../../schemas/faq.schema";
import type {
  FaqLanguage,
  FaqRecordStatus,
  FaqUpsertPayload,
} from "../../types/faq.types";

export interface FaqFormDialogProps {
  editor: EditorState;
  categories: string[];
  isSubmitting: boolean;
  serverError: string | null;
  onClose: () => void;
  onSubmit: (payload: FaqUpsertPayload) => Promise<void>;
}

type FieldErrors = Partial<Record<keyof FaqUpsertPayload, string>>;

interface FormDraft {
  language: FaqLanguage;
  category: string;
  question: string;
  answer: string;
  displayOrder: string;
  status: FaqRecordStatus;
}

function buildInitialDraft(editor: EditorState): FormDraft {
  if (editor.mode === "edit") {
    return {
      language: editor.faq.language,
      category: editor.faq.category,
      question: editor.faq.question,
      answer: editor.faq.answer,
      displayOrder: String(editor.faq.display_order),
      status: editor.faq.status,
    };
  }

  return {
    language:
      editor.mode === "create" ? (editor.defaultLanguage ?? "en") : "en",
    category: "",
    question: "",
    answer: "",
    displayOrder: "0",
    status: "draft",
  };
}

export function FaqFormDialog(props: FaqFormDialogProps) {
  const { editor } = props;

  if (editor.mode === "closed") {
    return null;
  }

  const editorKey =
    editor.mode === "edit"
      ? `edit-${editor.faq.faq_id}`
      : `create-${editor.defaultLanguage ?? "en"}`;

  return <FaqFormDialogContent key={editorKey} {...props} />;
}

function FaqFormDialogContent({
  editor,
  categories,
  isSubmitting,
  serverError,
  onClose,
  onSubmit,
}: FaqFormDialogProps) {
  const categoryListId = useId();

  const [draft, setDraft] = useState<FormDraft>(() =>
    buildInitialDraft(editor),
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const isEdit = editor.mode === "edit";

  const handleFormSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    setFieldErrors({});

    const parsed = faqUpsertSchema.safeParse({
      language: draft.language,
      category: draft.category,
      question: draft.question,
      answer: draft.answer,
      display_order: draft.displayOrder,
      status: draft.status,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};

      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FaqUpsertPayload | undefined;

        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }

      setFieldErrors(nextErrors);
      return;
    }

    try {
      await onSubmit(parsed.data);
    } catch {
      // Error state is surfaced via serverError from useAdminFaqManager.
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="faq-form-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
          <h2
            id="faq-form-dialog-title"
            className="text-lg font-semibold text-slate-900"
          >
            {isEdit ? "Edit FAQ" : "Create FAQ"}
          </h2>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="rounded px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
          {serverError && (
            <div
              role="alert"
              className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
            >
              {serverError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Language
              </label>

              <select
                value={draft.language}
                disabled={isSubmitting}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    language: e.target.value as FaqLanguage,
                  }))
                }
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {FAQ_LANGUAGE_VALUES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang === "en" ? "English (en)" : "Chinese (zh)"}
                  </option>
                ))}
              </select>

              {fieldErrors.language && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.language}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Status
              </label>

              <select
                value={draft.status}
                disabled={isSubmitting}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    status: e.target.value as FaqRecordStatus,
                  }))
                }
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {FAQ_STATUS_VALUES.map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>

              {fieldErrors.status && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.status}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Display order
              </label>

              <input
                type="number"
                min={0}
                max={MAX_FAQ_DISPLAY_ORDER}
                step={1}
                value={draft.displayOrder}
                disabled={isSubmitting}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    displayOrder: e.target.value,
                  }))
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums"
              />

              {fieldErrors.display_order && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.display_order}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Category
            </label>

            <input
              type="text"
              list={categoryListId}
              value={draft.category}
              maxLength={MAX_FAQ_CATEGORY_LENGTH}
              disabled={isSubmitting}
              placeholder="e.g. Shipping, Sizing, Payments"
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  category: e.target.value,
                }))
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />

            <datalist id={categoryListId}>
              {categories.map((cat) => (
                <option key={cat} value={cat} />
              ))}
            </datalist>

            {fieldErrors.category && (
              <p className="mt-1 text-xs text-rose-600">
                {fieldErrors.category}
              </p>
            )}
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-700">
                Question
              </label>

              <span className="text-xs text-slate-400 tabular-nums">
                {draft.question.length} / {MAX_FAQ_QUESTION_LENGTH}
              </span>
            </div>

            <input
              type="text"
              value={draft.question}
              maxLength={MAX_FAQ_QUESTION_LENGTH}
              disabled={isSubmitting}
              placeholder="Enter the customer question"
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  question: e.target.value,
                }))
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />

            {fieldErrors.question && (
              <p className="mt-1 text-xs text-rose-600">
                {fieldErrors.question}
              </p>
            )}
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-700">
                Answer
              </label>

              <span className="text-xs text-slate-400 tabular-nums">
                {draft.answer.length} / {MAX_FAQ_ANSWER_LENGTH}
              </span>
            </div>

            <textarea
              rows={8}
              value={draft.answer}
              maxLength={MAX_FAQ_ANSWER_LENGTH}
              disabled={isSubmitting}
              placeholder="Write the detailed FAQ answer..."
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  answer: e.target.value,
                }))
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900"
            />

            {fieldErrors.answer && (
              <p className="mt-1 text-xs text-rose-600">
                {fieldErrors.answer}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {isSubmitting
                ? isEdit
                  ? "Saving…"
                  : "Creating…"
                : isEdit
                  ? "Save changes"
                  : "Create FAQ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}