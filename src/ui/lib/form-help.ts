import type { HelpItem } from "@/ui/components/form-with-help";
import { RoleLabels } from "@/modules/auth/domain/role";

/** Qué puede hacer cada rol, según los permisos del servidor. */
export const ROLE_HELP: readonly HelpItem[] = [
  { title: RoleLabels.user, text: "Crea tickets y sigue los suyos. Consulta las categorías y prioridades activas." },
  { title: RoleLabels.technician, text: "Atiende y resuelve los tickets que tiene asignados. Crea y edita categorías y prioridades." },
  {
    title: RoleLabels.supervisor,
    text: "Ve todos los tickets, los asigna y los cierra. Administra categorías, prioridades y cuentas.",
  },
];

/** Roles y requisitos de la contraseña inicial, para crear una cuenta. */
export const NEW_ACCOUNT_HELP: readonly HelpItem[] = [
  ...ROLE_HELP,
  {
    title: "Contraseña inicial",
    text: "Evita contraseñas comunes, solo números o parecidas a los datos de la cuenta.",
  },
];

/** Consejos para crear o editar una categoría. */
export const CATEGORY_HELP: readonly HelpItem[] = [
  { title: "Nombre", text: "Usa pocas palabras y que se entiendan a la primera, como «Impresoras». No se puede repetir." },
  { title: "Descripción", text: "Cuenta qué problemas incluye, para que cada persona sepa si es la que necesita." },
  { title: "Categoría inactiva", text: "Las cuentas con rol Usuario dejan de verla. Técnicos y supervisores la siguen viendo." },
];

/** Consejos para crear o editar una prioridad. */
export const PRIORITY_HELP: readonly HelpItem[] = [
  { title: "Nombre", text: "Usa una palabra que indique la urgencia, como «Alta». No se puede repetir." },
  { title: "Descripción", text: "Explica cuándo elegirla, para que todas las personas usen el mismo criterio." },
  { title: "Prioridad inactiva", text: "No se puede elegir en tickets nuevos. Los que ya la usan la conservan." },
];

/** Consejos para crear un ticket. */
export const TICKET_HELP: readonly HelpItem[] = [
  { title: "Título", text: "Resume el problema en una frase, como «La impresora del segundo piso no imprime»." },
  { title: "Descripción", text: "Cuenta qué hacías, qué mensaje apareció y desde cuándo ocurre. No escribas contraseñas." },
  { title: "Después de crearlo", text: "Un supervisor lo asignará a un técnico. Podrás seguir su avance y agregar comentarios." },
];

/** Requisitos de la contraseña y efectos de cambiarla. */
export const PASSWORD_HELP: readonly HelpItem[] = [
  { title: "Longitud", text: "Debe tener al menos 10 caracteres." },
  { title: "Qué evitar", text: "Contraseñas comunes, solo números o parecidas a tu nombre, usuario o correo electrónico." },
  { title: "Al guardar", text: "Cerraremos tu sesión en todos tus dispositivos y volverás a iniciar sesión." },
];
