import type { Ticket } from "@/modules/tickets/domain/ticket";
import type { TicketRepository } from "@/modules/tickets/domain/ticket-repository";

/** Consulta un ticket por su identificador. */
export class GetTicket {
  constructor(private readonly repository: TicketRepository) {}

  /** Devuelve el ticket solicitado. */
  execute(id: number): Promise<Ticket> {
    return this.repository.get(id);
  }
}
