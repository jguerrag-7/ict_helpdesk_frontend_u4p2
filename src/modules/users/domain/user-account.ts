import type { Role } from "@/modules/auth/domain/role";

/** Cuenta de una persona que usa la Mesa de Ayuda. */
export interface UserAccount {
  readonly id: number;
  readonly email: string;
  readonly username: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly fullName: string;
  readonly role: Role | null;
  readonly roleLabel: string;
  readonly isActive: boolean;
  readonly dateJoined: string;
  readonly lastLogin: string | null;
}

/** Datos para actualizar una cuenta. */
export interface UserAccountDraft {
  readonly email: string;
  readonly username: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly role: Role;
  readonly isActive: boolean;
}

/** Datos para crear una cuenta, con su contraseña inicial. */
export interface NewUserAccountDraft extends UserAccountDraft {
  readonly password: string;
}
