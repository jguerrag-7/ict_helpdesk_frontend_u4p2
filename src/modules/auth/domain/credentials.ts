import { ValidationError } from "@/modules/shared/domain/errors";

/** Correo electrónico y contraseña con los que se inicia sesión. */
export interface Credentials {
  readonly email: string;
  readonly password: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Valida y normaliza las credenciales antes de enviarlas al servidor. */
export function createCredentials(email: string, password: string): Credentials {
  const normalizedEmail = email.trim().toLowerCase();
  const fieldErrors: Record<string, string[]> = {};
  if (!normalizedEmail) {
    fieldErrors.email = ["Escribe tu correo electrónico."];
  } else if (!EMAIL_PATTERN.test(normalizedEmail)) {
    fieldErrors.email = ["Escribe un correo electrónico válido, por ejemplo nombre@empresa.com."];
  }
  if (!password) {
    fieldErrors.password = ["Escribe tu contraseña."];
  }
  if (Object.keys(fieldErrors).length > 0) {
    throw new ValidationError("Revisa los datos marcados e inténtalo de nuevo.", fieldErrors);
  }
  return { email: normalizedEmail, password };
}
