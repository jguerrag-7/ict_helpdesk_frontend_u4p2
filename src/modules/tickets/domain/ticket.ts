import { ValidationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";

/** Estados de un ticket, en el orden en que se recorren. */
export const TicketStatuses = ["open", "in_progress", "resolved", "closed"] as const;

/** Estado de un ticket. */
export type TicketStatus = (typeof TicketStatuses)[number];

/** Nombres de los estados para mostrar en la interfaz. */
export const TicketStatusLabels: Record<TicketStatus, string> = {
  open: "Abierto",
  in_progress: "En proceso",
  resolved: "Resuelto",
  closed: "Cerrado",
};

/** Indica si el valor recibido corresponde a un estado válido. */
export function isTicketStatus(value: unknown): value is TicketStatus {
  return typeof value === "string" && (TicketStatuses as readonly string[]).includes(value);
}

/** Elemento relacionado con un ticket, con su nombre para mostrar. */
export interface NamedReference {
  readonly id: number;
  readonly name: string;
}

/** Solicitud de soporte técnico que reporta una persona. */
export interface Ticket {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly category: NamedReference;
  readonly priority: NamedReference;
  readonly status: TicketStatus;
  /** Estado al que la persona en sesión puede pasar el ticket, o null si no puede cambiarlo. */
  readonly nextStatus: TicketStatus | null;
  readonly requester: NamedReference;
  readonly assignedTo: NamedReference | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly resolvedAt: string | null;
  readonly closedAt: string | null;
}

/** Comentario de seguimiento en un ticket. */
export interface TicketComment {
  readonly id: number;
  readonly author: NamedReference;
  readonly body: string;
  readonly createdAt: string;
}

/** Datos para crear un ticket. */
export interface TicketDraft {
  readonly title: string;
  readonly description: string;
  readonly categoryId: number;
  readonly priorityId: number;
}

/** Indica si el ticket todavía se puede asignar a un técnico. */
export function isAssignable(ticket: Ticket): boolean {
  return ticket.status === "open" || ticket.status === "in_progress";
}

/** Valida y normaliza los datos de un ticket nuevo. */
export function createTicketDraft(
  title: string,
  description: string,
  categoryId: number | null,
  priorityId: number | null,
): TicketDraft {
  const normalizedTitle = title.split(/\s+/).filter(Boolean).join(" ");
  const normalizedDescription = description.trim();
  const fieldErrors: Record<string, string[]> = {};
  if (!normalizedTitle) {
    fieldErrors.title = ["Escribe el título del ticket."];
  } else if (normalizedTitle.length < 5) {
    fieldErrors.title = ["El título debe tener al menos 5 caracteres."];
  } else if (normalizedTitle.length > 120) {
    fieldErrors.title = ["El título puede tener hasta 120 caracteres."];
  }
  if (!normalizedDescription) {
    fieldErrors.description = ["Describe el problema."];
  } else if (normalizedDescription.length > 2000) {
    fieldErrors.description = ["La descripción puede tener hasta 2000 caracteres."];
  }
  if (categoryId === null) {
    fieldErrors.category = ["Elige una categoría."];
  }
  if (priorityId === null) {
    fieldErrors.priority = ["Elige una prioridad."];
  }
  if (categoryId === null || priorityId === null || Object.keys(fieldErrors).length > 0) {
    throw new ValidationError(SharedMessages.invalidData, fieldErrors);
  }
  return { title: normalizedTitle, description: normalizedDescription, categoryId, priorityId };
}

/** Valida y normaliza el texto de un comentario. */
export function createCommentBody(body: string): string {
  const normalized = body.trim();
  if (!normalized) {
    throw new ValidationError(SharedMessages.invalidData, { body: ["Escribe el comentario."] });
  }
  if (normalized.length > 1000) {
    throw new ValidationError(SharedMessages.invalidData, { body: ["El comentario puede tener hasta 1000 caracteres."] });
  }
  return normalized;
}
