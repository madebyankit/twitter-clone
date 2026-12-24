/**
 * The session is just the JWT in localStorage; the user's id and username are read from its payload.
 * The backend is the real authority: these helpers only drive the UI.
 */

const TOKEN_KEY = "token";

type TokenPayload = { id?: number; username?: string; exp?: number };

export type SessionUser = { id: number; username: string };

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function saveToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearSession(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function decodeToken(token: string): TokenPayload | null {
  try {
    const b64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(b64)) as TokenPayload;
  } catch {
    return null;
  }
}

/** True when the token carries an `exp` claim (seconds) that has already passed. */
export function isTokenExpired(token: string): boolean {
  const exp = decodeToken(token)?.exp;
  return exp !== undefined && Date.now() / 1000 > exp;
}

export function getSessionUser(): SessionUser | null {
  const token = getToken();
  const payload = token ? decodeToken(token) : null;
  if (typeof payload?.id !== "number" || typeof payload.username !== "string") {
    return null;
  }
  return { id: payload.id, username: payload.username };
}
