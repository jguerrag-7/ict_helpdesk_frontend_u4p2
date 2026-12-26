import type { Ticket, TicketStatus } from "@/modules/tickets/domain/ticket";
import type { TicketRepository } from "@/modules/tickets/domain/ticket-repository";

/** Pasa un ticket al siguiente estado del flujo. */
export class ChangeTicketStatus {
  constructor(private readonly repository: TicketRepository) {}

  /** Cambia el estado del ticket; el servidor verifica el flujo y el rol. */
  execute(id: number, status: TicketStatus): Promise<Ticket> {
    return this.repository.changeStatus(id, status);
  }
}
