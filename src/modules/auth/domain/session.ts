import type { Profile } from "@/modules/auth/domain/profile";

/** Datos de la sesión que se comparten con los componentes de cliente. Nunca incluye los tokens. */
export type Session = Pick<Profile, "id" | "fullName" | "displayName" | "role" | "roleLabel" | "menu" | "permissions">;

/** Toma del perfil solo los datos que necesita la interfaz. */
export function toSession(profile: Profile): Session {
  const { id, fullName, displayName, role, roleLabel, menu, permissions } = profile;
  return { id, fullName, displayName, role, roleLabel, menu, permissions };
}
