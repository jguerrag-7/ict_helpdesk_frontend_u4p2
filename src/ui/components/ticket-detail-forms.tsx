"use client";

import { useActionState } from "react";
import type { NamedReference, TicketStatus } from "@/modules/tickets/domain/ticket";
import { addTicketCommentAction, assignTicketAction, changeTicketStatusAction } from "@/ui/actions/ticket-actions";
import { FormField } from "@/ui/components/form-field";
import { Notice } from "@/ui/components/notice";
import { SubmitButton } from "@/ui/components/submit-button";
import { ClassNames } from "@/ui/lib/class-names";
import { type FormState, initialFormState } from "@/ui/lib/form-state";

const STATUS_ACTIONS: Record<TicketStatus, string> = {
  open: "Abrir ticket",
  in_progress: "Empezar a atender",
  resolved: "Marcar como resuelto",
  closed: "Cerrar ticket",
};

/** Mensaje general de un error que no pertenece a ningún campo visible. */
function generalError(state: FormState, field?: string): string | undefined {
  if (state.status !== "error" || (field && state.fieldErrors?.[field])) {
    return undefined;
  }
  return Object.values(state.fieldErrors ?? {})[0]?.[0] ?? state.message;
}

/** Formulario con el que un supervisor asigna el ticket a un técnico. */
export function AssignTicketForm({
  ticketId,
  technicians,
  assignedId,
}: {
  ticketId: number;
  technicians: NamedReference[];
  assignedId: number | null;
}) {
  const [state, formAction] = useActionState(assignTicketAction.bind(null, ticketId), initialFormState);
  const current = technicians.some((technician) => technician.id === assignedId) ? String(assignedId) : "";
  const selected = state.values?.assigned_to ?? current;
  const message = generalError(state, "assigned_to");
  return (
    <form action={formAction} className={ClassNames.form} noValidate>
      {message ? <Notice tone="error">{message}</Notice> : null}
      <FormField id="assigned_to" label="Técnico" required errors={state.fieldErrors?.assigned_to}>
        {(describedBy, invalid) => (
          <select
            key={selected}
            id="assigned_to"
            name="assigned_to"
            className={ClassNames.input}
            required
            defaultValue={selected}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          >
            <option value="">Elige un técnico</option>
            {technicians.map((technician) => (
              <option key={technician.id} value={technician.id}>
                {technician.name}
              </option>
            ))}
          </select>
        )}
      </FormField>
      <SubmitButton label={assignedId === null ? "Asignar" : "Cambiar técnico"} pendingLabel="Asignando…" fullWidth />
    </form>
  );
}

/** Botón que pasa el ticket al siguiente estado del flujo. */
export function ChangeStatusForm({ ticketId, nextStatus }: { ticketId: number; nextStatus: TicketStatus }) {
  const [state, formAction] = useActionState(changeTicketStatusAction.bind(null, ticketId, nextStatus), initialFormState);
  const message = generalError(state);
  return (
    <form action={formAction} className={ClassNames.form}>
      {message ? <Notice tone="error">{message}</Notice> : null}
      <SubmitButton label={STATUS_ACTIONS[nextStatus]} pendingLabel="Guardando…" fullWidth />
    </form>
  );
}

/** Formulario para agregar un comentario al ticket. */
export function TicketCommentForm({ ticketId }: { ticketId: number }) {
  const [state, formAction] = useActionState(addTicketCommentAction.bind(null, ticketId), initialFormState);
  const message = generalError(state, "body");
  return (
    <form action={formAction} className={ClassNames.form} noValidate>
      {message ? <Notice tone="error">{message}</Notice> : null}
      <FormField id="body" label="Nuevo comentario" required hint="Hasta 1000 caracteres." errors={state.fieldErrors?.body}>
        {(describedBy, invalid) => (
          <textarea
            id="body"
            name="body"
            className={ClassNames.textarea}
            maxLength={1000}
            rows={3}
            required
            defaultValue={state.values?.body}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <div>
        <SubmitButton label="Comentar" pendingLabel="Enviando…" />
      </div>
    </form>
  );
}
