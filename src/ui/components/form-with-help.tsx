import type { ReactNode } from "react";
import { ClassNames } from "@/ui/lib/class-names";

/** Punto de ayuda con un título corto y su explicación. */
export interface HelpItem {
  readonly title: string;
  readonly text: string;
}

/** Tarjeta de formulario con un panel de ayuda al lado, que pasa debajo en pantallas pequeñas. */
export function FormWithHelp({
  helpTitle,
  helpItems,
  children,
}: {
  helpTitle: string;
  helpItems: readonly HelpItem[];
  children: ReactNode;
}) {
  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <section className={ClassNames.card}>{children}</section>
      <aside aria-labelledby="form-help-title" className="flex flex-col gap-4 rounded-tarjeta bg-tinte p-6">
        <h2 id="form-help-title" className={ClassNames.titleCard}>
          {helpTitle}
        </h2>
        <dl className="flex flex-col gap-4">
          {helpItems.map((item) => (
            <div key={item.title}>
              <dt className="font-semibold text-marino">{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
