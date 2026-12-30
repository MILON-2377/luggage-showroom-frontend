import {
  rotateAuthTokens,
  type RotateAuthTokensResult,
} from "./rotate-auth-tokens";

// Keep the rotated result available to requests that arrived with the same
// cookie while the backend was processing a slow refresh.
const RECENT_ROTATION_TTL_MS = 9_000;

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

  // A timeout is ambiguous: the backend may still rotate the token. Never
  // replay the same refresh token automatically after an unavailable result.
  const promise = rotateAuthTokens(refreshToken)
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
