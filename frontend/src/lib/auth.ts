import { deleteClientCookie, getClientCookie, setClientCookie } from "./cookies";

// Access token: short-lived, readable by client JS so the API client can attach it.
// Refresh token: managed exclusively server-side via httpOnly cookies (see /api/auth routes).
const ACCESS_TOKEN_COOKIE = "sk_access_token";
const ACCESS_TOKEN_MAX_AGE_SECONDS = 15 * 60; // matches backend access-token-expiry-ms default

export function getAccessToken(): string | null {
  return getClientCookie(ACCESS_TOKEN_COOKIE);
}

export function setAccessToken(token: string) {
  setClientCookie(ACCESS_TOKEN_COOKIE, token, ACCESS_TOKEN_MAX_AGE_SECONDS);
}

export function clearAccessToken() {
  deleteClientCookie(ACCESS_TOKEN_COOKIE);
}
