import type { ReactNode } from "react";
import { buttonClass, ClassNames } from "@/ui/lib/class-names";

/** Formulario de búsqueda y filtros que se envía por la dirección de la página. */
export function SearchBar({
  action,
  search,
  placeholder,
  children,
}: {
  action: string;
  search: string;
  placeholder: string;
  children?: ReactNode;
}) {
  return (
    <form action={action} method="get" className="flex flex-wrap items-end gap-3 rounded-tarjeta border border-borde bg-superficie p-4" role="search">
      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-1.5">
        <label htmlFor="search" className={ClassNames.fieldLabel}>
          Buscar
        </label>
        <input key={search} id="search" name="search" type="search" defaultValue={search} placeholder={placeholder} className={ClassNames.input} />
      </div>
      {children}
      <button type="submit" className={buttonClass("secondary")}>
        Buscar
      </button>
    </form>
  );
}
