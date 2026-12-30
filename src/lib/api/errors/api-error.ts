export type ApiErrorDetails = {
  message: string;
  status: number;
  code?: string;
  details?: unknown;
  requestId?: string;
  cause?: unknown;
};

export type ApiErrorBody = {
  message: string;
  status: number;
  code?: string;
  details?: unknown;
  request_id?: string;
};

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly details?: unknown;
  readonly requestId?: string;
  readonly cause?: unknown;

  constructor({ message, status, code, details, requestId, cause }: ApiErrorDetails) {
    super(message);

    this.name = "ApiError";
    this.status = Number.isInteger(status) && status >= 100 && status <= 599 ? status : 500;

    if (code !== undefined) {
      this.code = code;
    }

    if (details !== undefined) {
      this.details = details;
    }

    if (requestId !== undefined) this.requestId = requestId;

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
      ...(this.requestId !== undefined && { request_id: this.requestId }),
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



type ValidationIssue = {
  field: string | null;
  message: string;
};

function getFieldKey(source: unknown): string | null {
  const parts: unknown[] =
    typeof source === "string"
      ? source.split(".")
      : Array.isArray(source)
        ? source
        : [];

  const segments = parts
    .filter(
      (part): part is string | number =>
        typeof part === "string" || typeof part === "number",
    )
    .map(String);

  if (segments.length > 0 && LOCATION_ROOTS.has(segments[0])) {
    segments.shift();
  }

  const key = segments
    .filter((segment) => segment !== "" && !/^\d+$/.test(segment))
    .at(-1);

  return key ?? null;
}

function toValidationIssue(item: unknown): ValidationIssue | null {
  if (!item || typeof item !== "object") {
    return null;
  }

  const record = item as {
    field?: unknown;
    message?: unknown;
    loc?: unknown;
    msg?: unknown;
  };

  const rawMessage =
    typeof record.message === "string"
      ? record.message
      : typeof record.msg === "string"
        ? record.msg
        : null;

  if (!rawMessage) {
    return null;
  }

  const message = rawMessage.replace(/^Value error,\s*/i, "").trim();

  if (!isSafeUserMessage(message)) {
    return null;
  }

  return {
    field: getFieldKey(record.field ?? record.loc),
    message,
  };
}

function getValidationIssues(error: ApiError): ValidationIssue[] {
  const details = error.details;

  const items: unknown[] = Array.isArray(details)
    ? details
    : details &&
      typeof details === "object" &&
      Array.isArray((details as { detail?: unknown }).detail)
      ? (details as { detail: unknown[] }).detail
      : [];

  return items
    .map(toValidationIssue)
    .filter((issue): issue is ValidationIssue => issue !== null);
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

  const issues = getValidationIssues(error);

  if (issues.length > 0) {
    return issues
      .slice(0, 3)
      .map((issue) =>
        issue.field
          ? `${issue.field.replaceAll("_", " ")}: ${issue.message}`
          : issue.message,
      )
      .join(" • ");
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

  const fieldErrors: Record<string, string> = {};

  for (const issue of getValidationIssues(error)) {
    if (issue.field && !fieldErrors[issue.field]) {
      fieldErrors[issue.field] = issue.message;
    }
  }

  return fieldErrors;
}




