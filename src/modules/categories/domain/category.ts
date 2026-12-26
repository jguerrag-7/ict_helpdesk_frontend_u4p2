import { ValidationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";

/** Categoría con la que se clasifican las solicitudes de soporte técnico. */
export interface Category {
  readonly id: number;
  readonly name: string;
  readonly description: string;
  readonly isActive: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly createdByName: string | null;
  readonly updatedByName: string | null;
}

/** Datos para crear o actualizar una categoría. */
export interface CategoryDraft {
  readonly name: string;
  readonly description: string;
  readonly isActive: boolean;
}

/** Valida y normaliza los datos de una categoría. */
export function createCategoryDraft(name: string, description: string, isActive: boolean): CategoryDraft {
  const normalizedName = name.split(/\s+/).filter(Boolean).join(" ");
  const normalizedDescription = description.trim();
  const fieldErrors: Record<string, string[]> = {};
  if (!normalizedName) {
    fieldErrors.name = ["Escribe el nombre de la categoría."];
  } else if (normalizedName.length < 3) {
    fieldErrors.name = ["El nombre debe tener al menos 3 caracteres."];
  } else if (normalizedName.length > 80) {
    fieldErrors.name = ["El nombre puede tener hasta 80 caracteres."];
  }
  if (normalizedDescription.length > 500) {
    fieldErrors.description = ["La descripción puede tener hasta 500 caracteres."];
  }
  if (Object.keys(fieldErrors).length > 0) {
    throw new ValidationError(SharedMessages.invalidData, fieldErrors);
  }
  return { name: normalizedName, description: normalizedDescription, isActive };
}
