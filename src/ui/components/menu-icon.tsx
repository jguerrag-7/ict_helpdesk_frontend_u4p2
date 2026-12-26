import { Circle, Flag, House, KeyRound, type LucideIcon, Tag, Ticket, Users } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  home: House,
  ticket: Ticket,
  tag: Tag,
  flag: Flag,
  users: Users,
  key: KeyRound,
};

/** Ícono lineal del menú según la clave que envía el servidor. */
export function MenuIcon({ name, size = 20 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? Circle;
  return <Icon size={size} strokeWidth={2} aria-hidden="true" focusable="false" />;
}
