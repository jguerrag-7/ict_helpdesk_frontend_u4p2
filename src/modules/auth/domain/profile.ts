import type { Role } from "@/modules/auth/domain/role";

/** Acciones permitidas sobre un módulo. */
export interface ModulePermissions {
  readonly read: boolean;
  readonly create: boolean;
  readonly update: boolean;
  readonly delete: boolean;
}

/** Acciones permitidas sobre los tickets. */
export interface TicketPermissions {
  readonly read: boolean;
  readonly create: boolean;
  readonly update: boolean;
  readonly assign: boolean;
}

/** Permisos de la persona agrupados por módulo. */
export interface Permissions {
  readonly categories: ModulePermissions;
  readonly priorities: ModulePermissions;
  readonly tickets: TicketPermissions;
  readonly users: ModulePermissions;
}

/** Opción del menú principal que corresponde al rol de la persona. */
export interface MenuEntry {
  readonly key: string;
  readonly label: string;
  readonly description: string;
  readonly path: string;
  readonly icon: string;
}

/** Datos de la cuenta en sesión, con su menú y sus permisos. */
export interface Profile {
  readonly id: number;
  readonly email: string;
  readonly username: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly fullName: string;
  readonly displayName: string;
  readonly role: Role | null;
  readonly roleLabel: string;
  readonly menu: MenuEntry[];
  readonly permissions: Permissions;
}
