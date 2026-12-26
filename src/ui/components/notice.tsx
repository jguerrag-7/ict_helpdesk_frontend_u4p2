import { CircleAlert, CircleCheck, Info } from "lucide-react";
import type { ReactNode } from "react";

const ICONS = { success: CircleCheck, error: CircleAlert, info: Info };
const TONES = {
  success: "bg-exito-fondo text-exito",
  error: "bg-error-fondo text-error",
  info: "bg-tinte text-marino",
};

/** Aviso que explica qué pasó y qué sigue. */
export function Notice({ tone, children }: { tone: "success" | "error" | "info"; children: ReactNode }) {
  const Icon = ICONS[tone];
  return (
    <div className={`flex items-start gap-3 rounded-tarjeta px-4 py-3.5 font-medium ${TONES[tone]}`} role={tone === "error" ? "alert" : "status"}>
      <Icon size={20} strokeWidth={2} className="mt-px shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
