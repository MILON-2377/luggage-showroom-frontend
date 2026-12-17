export type ApiErrorDetails = {
  message: string;
  status: number;
  code?: string;
  details?: unknown;
  cause?: unknown;
};

export type ApiErrorBody = {
  message: string;
  status: number;
  code?: string;
  details?: unknown;
};

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly details?: unknown;
  readonly cause?: unknown;

  constructor({ message, status, code, details, cause }: ApiErrorDetails) {
    super(message);

    this.name = "ApiError";
    this.status = Number.isInteger(status) && status >= 100 && status <= 599 ? status : 500;

    if (code !== undefined) {
      this.code = code;
    }

    if (details !== undefined) {
      this.details = details;
    }

    if (cause !== undefined) {
      this.cause = cause;
    }

    Object.setPrototypeOf(this, new.target.prototype);

    if (typeof Error.captureStackTrace === "function") {
      Error.captureStackTrace(this, new.target);
    }
  }

  get isClientError(): boolean {
    return this.status >= 400 && this.status < 500;
  }

  get isServerError(): boolean {
    return this.status >= 500;
  }

  toJSON(): ApiErrorBody {
    return {
      message: this.message,
      status: this.status,
      ...(this.code !== undefined && { code: this.code }),
      ...(this.details !== undefined && { details: this.details }),
    };
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

const SENSITIVE_PATTERNS = [
  /traceback/i,
  /sql|postgres|psycopg|sqlalchemy|database|db_/i,
  /secret|token|password|cookie|authorization|env|api_key/i,
  /internal server|stack|exception|file ".*"/i,
  /\/app\/|\/src\/|node_modules/i,
];

function isSafeUserMessage(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > 240) return false;
  return !SENSITIVE_PATTERNS.some((pattern) => pattern.test(trimmed));
}

function formatFieldLabel(loc: unknown): string | null {
  if (!Array.isArray(loc) || loc.length === 0) return null;

  const parts = loc
    .filter(
      (part): part is string | number =>
        typeof part === "string" || typeof part === "number",
    )
    .filter((part) => part !== "body" && part !== "query" && part !== "path");

  if (parts.length === 0) return null;
  return String(parts[parts.length - 1]).replaceAll("_", " ");
}

export function getFriendlyApiErrorMessage(
  error: unknown,
  fallback = "Unable to complete request. Please review your entries and try again.",
): string {
  if (!isApiError(error)) {
    return fallback;
  }

  if (error.isServerError) {
    return "Something went wrong on our end. Please try again in a moment.";
  }

  const body = error.details as
    | { detail?: unknown; message?: unknown }
    | undefined;

  if (body && Array.isArray(body.detail)) {
    const messages: string[] = [];

    for (const item of body.detail) {
      if (!item || typeof item !== "object") continue;
      const record = item as { loc?: unknown; msg?: unknown };
      if (typeof record.msg !== "string") continue;

      const cleanMsg = record.msg.replace(/^Value error,\s*/i, "").trim();
      if (!isSafeUserMessage(cleanMsg)) continue;

      const field = formatFieldLabel(record.loc);
      messages.push(field ? `${field}: ${cleanMsg}` : cleanMsg);
    }

    if (messages.length > 0) {
      return messages.slice(0, 3).join(" • ");
    }
  }

  if (
    body &&
    typeof body.detail === "string" &&
    isSafeUserMessage(body.detail)
  ) {
    return body.detail.trim();
  }

  if (
    body &&
    typeof body.message === "string" &&
    isSafeUserMessage(body.message)
  ) {
    return body.message.trim();
  }

  if (error.status === 422) {
    return "Some fields are invalid or incomplete. Please review your inputs and try again.";
  }

  if (isSafeUserMessage(error.message)) {
    return error.message.trim();
  }

  return fallback;
}


export function getFieldErrors(error: unknown): Record<string, string> {
  if (!isApiError(error) || error.isServerError) {
    return {};
  }

  const body = error.details as { detail?: unknown } | undefined;

  if (!body || !Array.isArray(body.detail)) {
    return {};
  }

  const fieldErrors: Record<string, string> = {};

  for (const item of body.detail) {
    if (!item || typeof item !== "object") continue;

    const record = item as { loc?: unknown; msg?: unknown };

    if (!Array.isArray(record.loc) || typeof record.msg !== "string") continue;

    const field = record.loc[record.loc.length - 1];
    const cleanMsg = record.msg.replace(/^Value error,\s*/i, "").trim();

    if (typeof field !== "string" || fieldErrors[field]) continue;
    if (!isSafeUserMessage(cleanMsg)) continue;

    fieldErrors[field] = cleanMsg;
  }

  return fieldErrors;
}