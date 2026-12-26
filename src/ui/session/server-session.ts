import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { type Container, createContainer } from "@/composition/container";
import { buildSessionCookies, SessionCookieNames } from "@/composition/session-cookies";
import type { Profile } from "@/modules/auth/domain/profile";
import type { SessionTokens } from "@/modules/auth/domain/session-tokens";
import { ServerConfig } from "@/modules/shared/infrastructure/server-config";

/** Lee los tokens guardados en las cookies de la petición. */
export async function readSessionTokens(): Promise<Partial<SessionTokens>> {
  const store = await cookies();
  return {
    access: store.get(SessionCookieNames.access)?.value,
    refresh: store.get(SessionCookieNames.refresh)?.value,
  };
}

/** Guarda los tokens de la sesión en cookies protegidas. */
export async function storeSessionTokens(tokens: SessionTokens): Promise<void> {
  const store = await cookies();
  buildSessionCookies(tokens, ServerConfig.secureCookies).forEach((cookie) => store.set(cookie));
}

/** Elimina las cookies de la sesión. */
export async function clearSessionTokens(): Promise<void> {
  const store = await cookies();
  store.delete(SessionCookieNames.access);
  store.delete(SessionCookieNames.refresh);
}

/** Devuelve los casos de uso con el token de la sesión actual. */
export async function getContainer(): Promise<Container> {
  return createContainer(ServerConfig, async () => (await readSessionTokens()).access);
}

/** Devuelve el perfil de la persona en sesión, una sola vez por petición. */
export const getCurrentProfile = cache(async (): Promise<Profile> => {
  const container = await getContainer();
  return container.auth.getProfile.execute();
});
