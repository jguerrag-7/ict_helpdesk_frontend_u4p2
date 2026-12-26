import type { ReactNode } from "react";
import { ClassNames } from "@/ui/lib/class-names";

/** Página completa que explica un problema y ofrece una salida. */
export function StatusPage({
  eyebrow,
  title,
  message,
  children,
}: {
  eyebrow: string;
  title: string;
  message: string;
  children: ReactNode;
}) {
  return (
    <main id="main-content" className="grid min-h-screen place-items-center p-6">
      <div className="flex max-w-130 flex-col items-start gap-4 rounded-bloque border border-borde bg-superficie p-10">
        <p className="text-xs font-semibold tracking-[0.08em] text-azul-ti uppercase">{eyebrow}</p>
        <h1 className={ClassNames.titleSection}>{title}</h1>
        <p className={ClassNames.lead}>{message}</p>
        {children}
      </div>
    </main>
  );
}
