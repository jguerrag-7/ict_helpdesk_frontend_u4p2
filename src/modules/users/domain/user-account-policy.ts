import { isRole } from "@/modules/auth/domain/role";
import type { NewUserAccountDraft, UserAccountDraft } from "@/modules/users/domain/user-account";
import { ValidationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";

/** Datos del formulario de una cuenta. */
export interface UserAccountInput {
  readonly email: string;
  readonly username: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly role: string;
  readonly isActive: boolean;
  readonly password?: string;
  readonly passwordConfirmation?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[\w.@+-]+$/;

/** Valida y normaliza los datos de una cuenta antes de enviarlos al servidor. */
export function createUserAccountDraft(input: UserAccountInput, requirePassword: true): NewUserAccountDraft;
export function createUserAccountDraft(input: UserAccountInput, requirePassword: false): UserAccountDraft;
export function createUserAccountDraft(
  input: UserAccountInput,
  requirePassword: boolean,
): UserAccountDraft | NewUserAccountDraft {
  const email = input.email.trim().toLowerCase();
  const username = input.username.trim();
  const fieldErrors: Record<string, string[]> = {};
  if (!email) {
    fieldErrors.email = ["Escribe el correo electrónico."];
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = ["Escribe un correo electrónico válido, por ejemplo nombre@empresa.com."];
  }
  if (!username) {
    fieldErrors.username = ["Escribe el nombre de usuario."];
  } else if (!USERNAME_PATTERN.test(username) || username.length > 150) {
    fieldErrors.username = ["Usa hasta 150 letras, números o los signos @ . + - _ sin espacios."];
  }
  if (!isRole(input.role)) {
    fieldErrors.role = ["Elige un rol."];
  }
  if (requirePassword) {
    if (!input.password) {
      fieldErrors.password = ["Escribe una contraseña inicial."];
    } else if (input.password.length < 10) {
      fieldErrors.password = ["La contraseña debe tener al menos 10 caracteres."];
    }
    if (input.password !== input.passwordConfirmation) {
      fieldErrors.password_confirmation = ["Las contraseñas no coinciden. Escríbela de nuevo."];
    }
  }
  if (Object.keys(fieldErrors).length > 0 || !isRole(input.role)) {
    throw new ValidationError(SharedMessages.invalidData, fieldErrors);
  }
  const draft: UserAccountDraft = {
    email,
    username,
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    role: input.role,
    isActive: input.isActive,
  };
  return requirePassword ? { ...draft, password: input.password ?? "" } : draft;
}
