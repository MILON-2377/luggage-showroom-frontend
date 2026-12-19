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

// Only block text that looks like leaked internals (stack traces, driver/ORM
// names, file paths). Ordinary validation wording such as "Password must be at
// least 8 characters" or "Invalid token" must remain visible to the user.
const SENSITIVE_PATTERNS = [
  /traceback/i,
  /\b(sqlalchemy|psycopg\d*|asyncpg|postgres(?:ql)?|sqlite|mysql)\b/i,
  /\bsql\b/i,
  /\bdb_[a-z_]+/i,
  /\bapi_key\b/i,
  /internal server error/i,
  /\bstack\s*trace\b/i,
  /\bunhandled exception\b/i,
  /file ".*"/i,
  /\/app\/|\/src\/|node_modules/i,
];

const LOCATION_ROOTS = new Set(["body", "query", "path", "header", "cookie"]);

function isSafeUserMessage(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > 240) return false;
  return !SENSITIVE_PATTERNS.some((pattern) => pattern.test(trimmed));
}

function toPathParts(loc: unknown): string[] {
  if (!Array.isArray(loc)) return [];

  const parts = loc
    .filter(
      (part): part is string | number =>
        typeof part === "string" || typeof part === "number",
    )
    .map(String);

  if (parts.length > 0 && LOCATION_ROOTS.has(parts[0])) {
    parts.shift();
  }

  return parts;
}

function formatFieldLabel(loc: unknown): string | null {
  const parts = toPathParts(loc).filter((part) => !/^\d+$/.test(part));

  if (parts.length === 0) return null;
  return parts[parts.length - 1].replaceAll("_", " ");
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

/**
 * Returns field errors keyed by the full dotted path with the location root
 * ("body", "query", ...) removed, e.g. "name" or "items.0.quantity".
 */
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

    if (typeof record.msg !== "string") continue;

    const key = toPathParts(record.loc).join(".");

    if (!key || fieldErrors[key] !== undefined) continue;

    const cleanMsg = record.msg.replace(/^Value error,\s*/i, "").trim();

    if (!isSafeUserMessage(cleanMsg)) continue;

    fieldErrors[key] = cleanMsg;
  }

  return fieldErrors;
}