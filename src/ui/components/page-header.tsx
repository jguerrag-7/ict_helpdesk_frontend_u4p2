import type { ReactNode } from "react";
import { ClassNames } from "@/ui/lib/class-names";

/** Encabezado de una sección con su título, descripción y acción principal. */
export function PageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className={ClassNames.titleSection}>{title}</h1>
        {description ? <p className={`${ClassNames.lead} mt-1`}>{description}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </header>
  );
}
