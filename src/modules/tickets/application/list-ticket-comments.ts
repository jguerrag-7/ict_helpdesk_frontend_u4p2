import type { ListQuery, Page } from "@/modules/shared/domain/page";
import type { TicketComment } from "@/modules/tickets/domain/ticket";
import type { TicketRepository } from "@/modules/tickets/domain/ticket-repository";

/** Consulta los comentarios de un ticket. */
export class ListTicketComments {
  constructor(private readonly repository: TicketRepository) {}

  /** Devuelve la página de comentarios solicitada, del más antiguo al más reciente. */
  execute(id: number, query: ListQuery): Promise<Page<TicketComment>> {
    return this.repository.listComments(id, query);
  }
}
