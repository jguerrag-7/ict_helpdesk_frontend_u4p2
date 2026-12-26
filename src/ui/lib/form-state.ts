import { DomainError, type FieldErrors, ValidationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";

/** Estado que devuelve una acción de formulario para mostrar el resultado. */
export interface FormState {
  readonly status: "idle" | "error" | "success";
  readonly message?: string;
  readonly fieldErrors?: FieldErrors;
  readonly values?: Record<string, string>;
}

/** Estado inicial de un formulario. */
export const initialFormState: FormState = { status: "idle" };

/** Convierte un error en el estado de formulario que verá la persona. */
export function toErrorState(error: unknown, values?: Record<string, string>): FormState {
  if (error instanceof ValidationError) {
    return { status: "error", message: error.message, fieldErrors: error.fieldErrors, values };
  }
  if (error instanceof DomainError) {
    return { status: "error", message: error.message, values };
  }
  return { status: "error", message: SharedMessages.unexpected, values };
}

/** Lee un campo de texto de un formulario. */
export function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/** Lee una casilla de verificación de un formulario. */
export function readCheckbox(formData: FormData, key: string): boolean {
  return formData.get(key) === "on";
}
