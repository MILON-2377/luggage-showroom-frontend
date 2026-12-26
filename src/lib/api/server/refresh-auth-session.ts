import "server-only";

import { getRefreshToken } from "./get-refresh-token";
import { rotateAuthTokensOnce } from "./rotate-auth-tokens-once";

export type RefreshAuthResult = {
  accessToken: string;
  setCookies: string[];
};

export async function refreshAuthSession(): Promise<RefreshAuthResult | null> {
  const refreshToken = await getRefreshToken();

  if (!refreshToken) {
    return null;
  }

  const outcome = await rotateAuthTokensOnce(refreshToken);

  if (outcome.status !== "rotated") {
    return null;
  }

  return {
    accessToken: outcome.tokens.accessToken,
    setCookies: outcome.tokens.setCookies,
  };
}