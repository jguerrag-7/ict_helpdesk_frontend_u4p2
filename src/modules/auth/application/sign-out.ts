import type { AuthRepository } from "@/modules/auth/domain/auth-repository";

/** Cierra la sesión invalidando el token de actualización. */
export class SignOut {
  constructor(private readonly repository: AuthRepository) {}

  /** Intenta invalidar la sesión en el servidor sin bloquear la salida de la persona. */
  async execute(accessToken?: string, refreshToken?: string): Promise<void> {
    if (!accessToken || !refreshToken) {
      return;
    }
    try {
      await this.repository.signOut(accessToken, refreshToken);
    } catch {
      return;
    }
  }
}
