import "server-only";
import { notFound, redirect } from "next/navigation";
import { AuthenticationError, NotFoundError } from "@/modules/shared/domain/errors";

/** Ruta que cierra la sesión local cuando el servidor la rechaza. */
export const SESSION_EXPIRED_PATH = "/session/expired";

/** Redirige o muestra la página adecuada para los errores de sesión y de recursos inexistentes. */
export function routeDomainError(error: unknown): void {
  if (error instanceof AuthenticationError) {
    redirect(SESSION_EXPIRED_PATH);
  }
  if (error instanceof NotFoundError) {
    notFound();
  }
}

/** Ejecuta una consulta y deriva los errores de sesión o de recursos inexistentes. */
export async function runQuery<T>(query: () => Promise<T>): Promise<T> {
  try {
    return await query();
  } catch (error) {
    routeDomainError(error);
    throw error;
  }
}
