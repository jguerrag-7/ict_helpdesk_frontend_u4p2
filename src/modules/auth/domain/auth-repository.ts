import type { Credentials } from "@/modules/auth/domain/credentials";
import type { Profile } from "@/modules/auth/domain/profile";
import type { SessionTokens } from "@/modules/auth/domain/session-tokens";

/** Resultado de iniciar sesión. */
export interface SignInResult {
  readonly tokens: SessionTokens;
  readonly profile: Profile;
}

/** Puerto de acceso a la autenticación de la Mesa de Ayuda. */
export interface AuthRepository {
  signIn(credentials: Credentials): Promise<SignInResult>;
  refresh(refreshToken: string): Promise<SessionTokens>;
  signOut(accessToken: string, refreshToken: string): Promise<void>;
  getProfile(accessToken: string): Promise<Profile>;
  changePassword(accessToken: string, currentPassword: string, newPassword: string): Promise<string>;
}
