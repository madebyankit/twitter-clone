/** Token storage and JWT payload helpers. The backend is the real authority; these only drive the UI. */

type TokenPayload = { id?: number; username?: string; exp?: number };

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
