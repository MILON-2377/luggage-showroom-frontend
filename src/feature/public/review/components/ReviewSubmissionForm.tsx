"use client";

import { useState } from "react";
import { useLanguage } from "@/src/providers";

import { submitPublicReview } from "../api/review.api";
import { submitReviewSchema } from "../schemas/review.schema";

type ReviewSubmissionFormProps = {
  onSubmitted?: () => void;
};

export function ReviewSubmissionForm({ onSubmitted }: ReviewSubmissionFormProps) {
  const { t } = useLanguage();
  const copy = t.reviewsPage;
  const [reviewerName, setReviewerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("");
  const [reviewerEmail, setReviewerEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitted(false);

    const parsed = submitReviewSchema.safeParse({
      reviewer_name: reviewerName,
      company_name: companyName,
      country,
      reviewer_email: reviewerEmail,
      rating,
      title,
      message,
      website,
    });

    if (!parsed.success) {
      const nextFieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextFieldErrors[key]) {
          nextFieldErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextFieldErrors);
      setError(parsed.error.issues[0]?.message ?? copy.formError);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitPublicReview({
        reviewer_name: parsed.data.reviewer_name,
        company_name: parsed.data.company_name ?? null,
        country: parsed.data.country ?? null,
        reviewer_email: parsed.data.reviewer_email ?? null,
        rating: parsed.data.rating,
        title: parsed.data.title ?? null,
        message: parsed.data.message,
        website: parsed.data.website ?? null,
      });

      setSubmitted(true);
      setReviewerName("");
      setCompanyName("");
      setCountry("");
      setReviewerEmail("");
      setRating(5);
      setTitle("");
      setMessage("");
      setWebsite("");
      onSubmitted?.();
    } catch (err) {
      setError(
        err instanceof Error && err.message.trim()
          ? err.message
          : copy.submitError,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-primary">
          {copy.share}
        </h2>
        <p className="mt-1 text-xs text-secondary">
          {copy.shareDescription}
        </p>
      </div>

      {submitted && (
        <div className="mb-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700">
          {copy.thankYou}
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-600">
          {error}
        </div>
      )}

      <form
        onSubmit={(e) => void handleSubmit(e)}
        noValidate
        className="space-y-4"
      >
        {/* Honeypot field — hidden from real users */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="review-website">{copy.website}</label>
          <input
            id="review-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-primary">{copy.rating}</span>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setRating(value);
                  setFieldErrors((prev) => {
                    const next = { ...prev };
                    delete next.rating;
                    return next;
                  });
                }}
                aria-label={`Rate ${value} out of 5 stars`}
                className={`text-2xl transition-colors ${
                  value <= rating ? "text-accent" : "text-border"
                }`}
              >
                ★
              </button>
            ))}
          </div>
          {fieldErrors.rating && (
            <p className="text-[11px] text-red-600">{fieldErrors.rating}</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-primary">{copy.name}</span>
            <input
              type="text"
              required
              maxLength={120}
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              placeholder={copy.namePlaceholder}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
            />
            {fieldErrors.reviewer_name && (
              <p className="text-[11px] text-red-600">
                {fieldErrors.reviewer_name}
              </p>
            )}
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-primary">{copy.company}</span>
            <input
              type="text"
              maxLength={150}
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder={copy.companyPlaceholder}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
            />
            {fieldErrors.company_name && (
              <p className="text-[11px] text-red-600">
                {fieldErrors.company_name}
              </p>
            )}
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-primary">{copy.country}</span>
            <input
              type="text"
              maxLength={100}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder={copy.countryPlaceholder}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
            />
            {fieldErrors.country && (
              <p className="text-[11px] text-red-600">{fieldErrors.country}</p>
            )}
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-primary">
              {copy.email} <span className="text-secondary">{copy.private}</span>
            </span>
            <input
              type="email"
              maxLength={255}
              value={reviewerEmail}
              onChange={(e) => setReviewerEmail(e.target.value)}
              placeholder={copy.emailPlaceholder}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
            />
            {fieldErrors.reviewer_email && (
              <p className="text-[11px] text-red-600">
                {fieldErrors.reviewer_email}
              </p>
            )}
          </label>
        </div>

        <label className="block space-y-1.5 text-xs">
          <span className="font-medium text-primary">{copy.headline}</span>
          <input
            type="text"
            maxLength={150}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={copy.headlinePlaceholder}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
          />
          {fieldErrors.title && (
            <p className="text-[11px] text-red-600">{fieldErrors.title}</p>
          )}
        </label>

        <label className="block space-y-1.5 text-xs">
          <span className="font-medium text-primary">{copy.reviewField}</span>
          <textarea
            required
            minLength={10}
            maxLength={2000}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={copy.reviewPlaceholder}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
          />
          {fieldErrors.message && (
            <p className="text-[11px] text-red-600">{fieldErrors.message}</p>
          )}
        </label>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accent disabled:opacity-60"
          >
            {isSubmitting ? copy.submitting : copy.submit}
          </button>
        </div>
      </form>
    </section>
  );
}