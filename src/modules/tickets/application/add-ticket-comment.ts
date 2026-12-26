import { createCommentBody, type TicketComment } from "@/modules/tickets/domain/ticket";
import type { TicketRepository } from "@/modules/tickets/domain/ticket-repository";

/** Agrega un comentario a un ticket. */
export class AddTicketComment {
  constructor(private readonly repository: TicketRepository) {}

  /** Valida el texto y agrega el comentario. */
  async execute(id: number, body: string): Promise<TicketComment> {
    return this.repository.addComment(id, createCommentBody(body));
  }
}
