import "server-only";

type TimeoutMode =
  /** Timer covers the whole request, including the response body. */
  | "total"
  /**
   * Timer covers only the wait for response headers. The caller must call
   * clearTimeout() once fetch() settles, so a stream or large download can
   * continue until it finishes or the client disconnects.
   */
  | "headers";

type BuildUpstreamRequestInitOptions = {
  request: Request;
  headers: Headers;
  timeoutMs?: number;
  timeoutMode?: TimeoutMode;
};

type NodeRequestInit = RequestInit & {
  duplex?: "half";
};

export type UpstreamRequestInit = {
  init: RequestInit;
  /** Stops the headers timer. Safe to call more than once. */
  clearTimeout: () => void;
};

const DEFAULT_TIMEOUT_MS = 30_000;
const MAX_TIMEOUT_MS = 2 ** 32 - 1;

const BODYLESS_METHODS = new Set(["GET", "HEAD"]);

function assertValidTimeout(timeoutMs: number): void {
  if (
    !Number.isSafeInteger(timeoutMs) ||
    timeoutMs <= 0 ||
    timeoutMs > MAX_TIMEOUT_MS
  ) {
    throw new Error("Invalid upstream request timeout.");
  }
}

function createRequestSignal(
  requestSignal: AbortSignal,
  timeoutMs: number,
  timeoutMode: TimeoutMode,
): { signal: AbortSignal; clearTimeout: () => void } {
  assertValidTimeout(timeoutMs);

  if (timeoutMode === "total") {
    return {
      signal: AbortSignal.any([
        requestSignal,
        AbortSignal.timeout(timeoutMs),
      ]),
      clearTimeout: () => undefined,
    };
  }

  const controller = new AbortController();

  const timer = setTimeout(() => {
    controller.abort(
      new DOMException("Upstream response headers timed out.", "TimeoutError"),
    );
  }, timeoutMs);

  return {
    signal: AbortSignal.any([requestSignal, controller.signal]),
    clearTimeout: () => clearTimeout(timer),
  };
}

export function buildUpstreamRequestInit({
  request,
  headers,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  timeoutMode = "total",
}: BuildUpstreamRequestInitOptions): UpstreamRequestInit {
  const method = request.method.toUpperCase();

  const { signal, clearTimeout: clearRequestTimeout } = createRequestSignal(
    request.signal,
    timeoutMs,
    timeoutMode,
  );

  const init: NodeRequestInit = {
    method,
    headers,
    cache: "no-store",
    redirect: "manual",
    signal,
  };

  if (!BODYLESS_METHODS.has(method) && request.body !== null) {
    init.body = request.body;
    init.duplex = "half";
  }

  return { init, clearTimeout: clearRequestTimeout };
}