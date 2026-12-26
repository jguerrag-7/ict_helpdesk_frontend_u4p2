import type { ListQuery, Page } from "@/modules/shared/domain/page";
import type { Ticket, TicketComment, TicketDraft, TicketStatus } from "@/modules/tickets/domain/ticket";

/** Filtros del listado de tickets. */
export interface TicketQuery extends ListQuery {
  readonly status?: TicketStatus;
  readonly priorityId?: number;
  readonly unassigned?: boolean;
}

/** Puerto de acceso a los tickets. */
export interface TicketRepository {
  list(query: TicketQuery): Promise<Page<Ticket>>;
  get(id: number): Promise<Ticket>;
  create(draft: TicketDraft): Promise<Ticket>;
  assign(id: number, technicianId: number): Promise<Ticket>;
  changeStatus(id: number, status: TicketStatus): Promise<Ticket>;
  listComments(id: number, query: ListQuery): Promise<Page<TicketComment>>;
  addComment(id: number, body: string): Promise<TicketComment>;
}
