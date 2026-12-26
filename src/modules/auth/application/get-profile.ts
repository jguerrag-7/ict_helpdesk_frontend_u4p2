import type { AuthRepository } from "@/modules/auth/domain/auth-repository";
import type { Profile } from "@/modules/auth/domain/profile";
import type { AccessTokenProvider } from "@/modules/shared/application/access-token";
import { AuthenticationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";

/** Obtiene los datos de la cuenta en sesión. */
export class GetProfile {
  constructor(
    private readonly repository: AuthRepository,
    private readonly accessToken: AccessTokenProvider,
  ) {}

  /** Devuelve el perfil o falla si no hay una sesión vigente. */
  async execute(): Promise<Profile> {
    const token = await this.accessToken();
    if (!token) {
      throw new AuthenticationError(SharedMessages.sessionExpired);
    }
    return this.repository.getProfile(token);
  }
}
