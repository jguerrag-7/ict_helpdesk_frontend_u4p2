"use client";

import { createContext, type ReactNode, useContext } from "react";
import type { Session } from "@/modules/auth/domain/session";

const SessionContext = createContext<Session | null>(null);

/** Comparte la sesión con los componentes de cliente que contiene. */
export function SessionProvider({ session, children }: { session: Session; children: ReactNode }) {
  return <SessionContext value={session}>{children}</SessionContext>;
}

/** Devuelve la sesión de la persona que usa el sistema. */
export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) {
    throw new Error("useSession debe usarse dentro de SessionProvider.");
  }
  return session;
}
