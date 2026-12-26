import type { AuthRepository } from "@/modules/auth/domain/auth-repository";
import type { AccessTokenProvider } from "@/modules/shared/application/access-token";
import { AuthenticationError, ValidationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";

/** Cambia la contraseña de la cuenta en sesión. */
export class ChangePassword {
  constructor(
    private readonly repository: AuthRepository,
    private readonly accessToken: AccessTokenProvider,
  ) {}

  /** Valida la confirmación y envía el cambio; devuelve el mensaje del servidor. */
  async execute(currentPassword: string, newPassword: string, confirmation: string): Promise<string> {
    const fieldErrors: Record<string, string[]> = {};
    if (!currentPassword) {
      fieldErrors.current_password = ["Escribe tu contraseña actual."];
    }
    if (!newPassword) {
      fieldErrors.new_password = ["Escribe la nueva contraseña."];
    }
    if (newPassword !== confirmation) {
      fieldErrors.confirmation = ["Las contraseñas no coinciden. Escríbela de nuevo."];
    }
    if (Object.keys(fieldErrors).length > 0) {
      throw new ValidationError(SharedMessages.invalidData, fieldErrors);
    }
    const token = await this.accessToken();
    if (!token) {
      throw new AuthenticationError(SharedMessages.sessionExpired);
    }
    return this.repository.changePassword(token, currentPassword, newPassword);
  }
}
