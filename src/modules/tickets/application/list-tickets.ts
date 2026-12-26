import type { Page } from "@/modules/shared/domain/page";
import type { Ticket } from "@/modules/tickets/domain/ticket";
import type { TicketQuery, TicketRepository } from "@/modules/tickets/domain/ticket-repository";

/** Consulta el listado paginado de tickets que la persona puede ver. */
export class ListTickets {
  constructor(private readonly repository: TicketRepository) {}

  /** Devuelve la página solicitada con los filtros aplicados. */
  execute(query: TicketQuery): Promise<Page<Ticket>> {
    return this.repository.list(query);
  }
}
