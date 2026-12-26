/** Roles disponibles en la Mesa de Ayuda. */
export const Roles = ["user", "technician", "supervisor"] as const;

/** Rol asignado a una cuenta. */
export type Role = (typeof Roles)[number];

/** Nombres de los roles para mostrar en la interfaz. */
export const RoleLabels: Record<Role, string> = {
  user: "Usuario",
  technician: "Técnico",
  supervisor: "Supervisor",
};

/** Texto que se muestra cuando una cuenta no tiene ningún rol. */
export const NO_ROLE_LABEL = "Sin rol";

/** Indica si el valor recibido corresponde a un rol válido. */
export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (Roles as readonly string[]).includes(value);
}
