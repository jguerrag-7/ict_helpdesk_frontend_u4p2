"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Container } from "@/composition/container";
import { AuthenticationError } from "@/modules/shared/domain/errors";
import type { TicketStatus } from "@/modules/tickets/domain/ticket";
import { SESSION_EXPIRED_PATH } from "@/ui/lib/error-routing";
import { type FormState, readText, toErrorState } from "@/ui/lib/form-state";
import { parseId } from "@/ui/lib/search-params";
import { getContainer } from "@/ui/session/server-session";

async function runTicketAction(
  operation: (container: Container) => Promise<{ id: number }>,
  notice: string,
  values?: Record<string, string>,
  ticketId?: number,
): Promise<FormState> {
  let id: number;
  try {
    const result = await operation(await getContainer());
    id = ticketId ?? result.id;
  } catch (error) {
    if (error instanceof AuthenticationError) {
      redirect(SESSION_EXPIRED_PATH);
    }
    return toErrorState(error, values);
  }
  revalidatePath("/tickets");
  revalidatePath(`/tickets/${id}`);
  redirect(`/tickets/${id}?notice=${notice}`);
}

/** Crea un ticket y muestra su detalle. */
export async function createTicketAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = {
    title: readText(formData, "title"),
    description: readText(formData, "description"),
    category: readText(formData, "category"),
    priority: readText(formData, "priority"),
  };
  return runTicketAction(
    (container) =>
      container.tickets.create.execute({
        title: values.title,
        description: values.description,
        categoryId: parseId(values.category),
        priorityId: parseId(values.priority),
      }),
    "created",
    values,
  );
}

/** Asigna el ticket al técnico elegido. */
export async function assignTicketAction(id: number, _previous: FormState, formData: FormData): Promise<FormState> {
  const technician = readText(formData, "assigned_to");
  return runTicketAction((container) => container.tickets.assign.execute(id, parseId(technician)), "assigned", {
    assigned_to: technician,
  });
}

/** Pasa el ticket al estado indicado. */
export async function changeTicketStatusAction(id: number, status: TicketStatus): Promise<FormState> {
  return runTicketAction((container) => container.tickets.changeStatus.execute(id, status), "status");
}

/** Agrega un comentario al ticket. */
export async function addTicketCommentAction(id: number, _previous: FormState, formData: FormData): Promise<FormState> {
  const body = readText(formData, "body");
  return runTicketAction((container) => container.tickets.addComment.execute(id, body), "commented", { body }, id);
}
