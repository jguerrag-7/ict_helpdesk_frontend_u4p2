import type { SessionTokens } from "@/modules/auth/domain/session-tokens";
import { readTokenExpiry } from "@/modules/auth/infrastructure/token-expiry";

/** Nombres de las cookies que guardan la sesión. */
export const SessionCookieNames = {
  access: "hd_access",
  refresh: "hd_refresh",
} as const;

/** Opciones de una cookie de sesión. */
export interface SessionCookie {
  readonly name: string;
  readonly value: string;
  readonly httpOnly: true;
  readonly sameSite: "lax";
  readonly secure: boolean;
  readonly path: "/";
  readonly maxAge: number;
}

function lifetimeSeconds(token: string, fallbackSeconds: number): number {
  const expiry = readTokenExpiry(token);
  if (expiry === null) {
    return fallbackSeconds;
  }
  return Math.max(0, Math.floor((expiry - Date.now()) / 1000));
}

/** Construye las cookies que guardan los tokens de la sesión. */
export function buildSessionCookies(tokens: SessionTokens, secure: boolean): SessionCookie[] {
  return [
    {
      name: SessionCookieNames.access,
      value: tokens.access,
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: lifetimeSeconds(tokens.access, 900),
    },
    {
      name: SessionCookieNames.refresh,
      value: tokens.refresh,
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: lifetimeSeconds(tokens.refresh, 43200),
    },
  ];
}
