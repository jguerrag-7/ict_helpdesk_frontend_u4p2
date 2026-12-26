import type { AuthRepository, SignInResult } from "@/modules/auth/domain/auth-repository";
import { createCredentials } from "@/modules/auth/domain/credentials";

/** Inicia sesión con correo electrónico y contraseña. */
export class SignIn {
  constructor(private readonly repository: AuthRepository) {}

  /** Valida las credenciales y devuelve los tokens y el perfil de la persona. */
  execute(email: string, password: string): Promise<SignInResult> {
    return this.repository.signIn(createCredentials(email, password));
  }
}
