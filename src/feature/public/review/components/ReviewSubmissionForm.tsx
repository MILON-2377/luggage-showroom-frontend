"use client";

import { useState } from "react";

import { submitPublicReview } from "../api/review.api";
import { submitReviewSchema } from "../schemas/review.schema";

type ReviewSubmissionFormProps = {
  onSubmitted?: () => void;
};

export function ReviewSubmissionForm({ onSubmitted }: ReviewSubmissionFormProps) {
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
      setError(parsed.error.issues[0]?.message ?? "Please check the form fields.");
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
          : "Unable to submit your review. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-primary">
          Share Your Experience
        </h2>
        <p className="mt-1 text-xs text-secondary">
          Submitted reviews appear publicly after moderation approval.
        </p>
      </div>

      {submitted && (
        <div className="mb-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700">
          Thank you! Your review has been submitted and is pending approval.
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
          <label htmlFor="review-website">Website</label>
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
          <span className="block text-xs font-medium text-primary">Rating</span>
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
            <span className="font-medium text-primary">Full Name *</span>
            <input
              type="text"
              required
              maxLength={120}
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
            />
            {fieldErrors.reviewer_name && (
              <p className="text-[11px] text-red-600">
                {fieldErrors.reviewer_name}
              </p>
            )}
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-primary">Company</span>
            <input
              type="text"
              maxLength={150}
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Company name"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
            />
            {fieldErrors.company_name && (
              <p className="text-[11px] text-red-600">
                {fieldErrors.company_name}
              </p>
            )}
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-primary">Country</span>
            <input
              type="text"
              maxLength={100}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="United States"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
            />
            {fieldErrors.country && (
              <p className="text-[11px] text-red-600">{fieldErrors.country}</p>
            )}
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-primary">
              Email <span className="text-secondary">(kept private)</span>
            </span>
            <input
              type="email"
              maxLength={255}
              value={reviewerEmail}
              onChange={(e) => setReviewerEmail(e.target.value)}
              placeholder="you@company.com"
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
          <span className="font-medium text-primary">Headline / Role</span>
          <input
            type="text"
            maxLength={150}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Purchasing Manager or Great OEM quality"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary outline-none focus:border-primary"
          />
          {fieldErrors.title && (
            <p className="text-[11px] text-red-600">{fieldErrors.title}</p>
          )}
        </label>

        <label className="block space-y-1.5 text-xs">
          <span className="font-medium text-primary">Review *</span>
          <textarea
            required
            minLength={10}
            maxLength={2000}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell others about product quality, communication, and delivery..."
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
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      </form>
    </section>
  );
}