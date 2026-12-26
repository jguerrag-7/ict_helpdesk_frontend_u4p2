import { ValidationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";
import type { Ticket } from "@/modules/tickets/domain/ticket";
import type { TicketRepository } from "@/modules/tickets/domain/ticket-repository";

/** Asigna un ticket a un técnico. */
export class AssignTicket {
  constructor(private readonly repository: TicketRepository) {}

  /** Asigna el ticket al técnico indicado; exige haber elegido uno. */
  async execute(id: number, technicianId: number | null): Promise<Ticket> {
    if (technicianId === null) {
      throw new ValidationError(SharedMessages.invalidData, { assigned_to: ["Elige un técnico."] });
    }
    return this.repository.assign(id, technicianId);
  }
}
