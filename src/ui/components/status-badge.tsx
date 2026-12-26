import { ClassNames } from "@/ui/lib/class-names";

/** Píldora de estado que siempre muestra texto además del color. */
export function StatusBadge({ active, activeLabel, inactiveLabel }: { active: boolean; activeLabel: string; inactiveLabel: string }) {
  return <span className={active ? ClassNames.badgeSuccess : ClassNames.badgeMuted}>{active ? activeLabel : inactiveLabel}</span>;
}
