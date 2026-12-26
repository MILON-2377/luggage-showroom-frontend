import {
  rotateAuthTokens,
  type RotateAuthTokensResult,
} from "./rotate-auth-tokens";

// Must stay below the backend REFRESH_REUSE_GRACE (10s).
const RECENT_ROTATION_TTL_MS = 8_000;

// 3 attempts of 3s each plus the backoff below is about 9.75s worst case,
// which stays inside the backend REFRESH_REUSE_GRACE (10s).
const MAX_ATTEMPTS = 3;
const RETRY_BACKOFF_MS = [250, 500] as const;

type RecentRotation = {
  outcome: RotateAuthTokensResult;
  expiresAt: number;
};

type RotationStore = {
  inflight: Map<string, Promise<RotateAuthTokensResult>>;
  recent: Map<string, RecentRotation>;
};

const STORE_KEY = Symbol.for("bagguage.auth.rotation-store");

type GlobalWithRotationStore = typeof globalThis & {
  [STORE_KEY]?: RotationStore;
};

function getStore(): RotationStore {
  const scope = globalThis as GlobalWithRotationStore;

  const store = scope[STORE_KEY] ?? {
    inflight: new Map<string, Promise<RotateAuthTokensResult>>(),
    recent: new Map<string, RecentRotation>(),
  };

  scope[STORE_KEY] = store;

  return store;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function rotateWithRetry(
  refreshToken: string,
): Promise<RotateAuthTokensResult> {
  let outcome = await rotateAuthTokens(refreshToken);

  for (
    let attempt = 1;
    attempt < MAX_ATTEMPTS && outcome.status === "unavailable";
    attempt += 1
  ) {
    await sleep(RETRY_BACKOFF_MS[attempt - 1]);
    outcome = await rotateAuthTokens(refreshToken);
  }

  return outcome;
}

export function rotateAuthTokensOnce(
  refreshToken: string,
): Promise<RotateAuthTokensResult> {
  const { inflight, recent } = getStore();
  const now = Date.now();

  for (const [key, entry] of recent) {
    if (entry.expiresAt <= now) {
      recent.delete(key);
    }
  }

  const cached = recent.get(refreshToken);

  if (cached) {
    return Promise.resolve(cached.outcome);
  }

  const existing = inflight.get(refreshToken);

  if (existing) {
    return existing;
  }

  const promise = rotateWithRetry(refreshToken)
    .then((outcome) => {
      if (outcome.status !== "unavailable") {
        recent.set(refreshToken, {
          outcome,
          expiresAt: Date.now() + RECENT_ROTATION_TTL_MS,
        });
      }

      return outcome;
    })
    .finally(() => {
      if (inflight.get(refreshToken) === promise) {
        inflight.delete(refreshToken);
      }
    });

  inflight.set(refreshToken, promise);

  return promise;
}