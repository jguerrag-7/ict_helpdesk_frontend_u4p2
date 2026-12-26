import { type TicketStatus, TicketStatusLabels } from "@/modules/tickets/domain/ticket";
import { ClassNames } from "@/ui/lib/class-names";

const TONES: Record<TicketStatus, string> = {
  open: ClassNames.badgeInfo,
  in_progress: ClassNames.badgeWarning,
  resolved: ClassNames.badgeSuccess,
  closed: ClassNames.badgeMuted,
};

/** Píldora con el estado de un ticket. */
export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  return <span className={TONES[status]}>{TicketStatusLabels[status]}</span>;
}
