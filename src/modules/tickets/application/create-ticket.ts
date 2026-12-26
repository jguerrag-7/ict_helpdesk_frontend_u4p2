import { createTicketDraft, type Ticket } from "@/modules/tickets/domain/ticket";
import type { TicketRepository } from "@/modules/tickets/domain/ticket-repository";

/** Datos del formulario de un ticket. */
export interface TicketInput {
  readonly title: string;
  readonly description: string;
  readonly categoryId: number | null;
  readonly priorityId: number | null;
}

/** Crea un ticket nuevo. */
export class CreateTicket {
  constructor(private readonly repository: TicketRepository) {}

  /** Valida los datos y crea el ticket. */
  async execute(input: TicketInput): Promise<Ticket> {
    const draft = createTicketDraft(input.title, input.description, input.categoryId, input.priorityId);
    return this.repository.create(draft);
  }
}
