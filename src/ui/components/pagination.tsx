import Link from "next/link";
import { buttonClass } from "@/ui/lib/class-names";
import { buildHref } from "@/ui/lib/search-params";

/** Navegación entre páginas de un listado. */
export function Pagination({
  path,
  page,
  totalPages,
  total,
  params,
}: {
  path: string;
  page: number;
  totalPages: number;
  total: number;
  params: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) {
    return <p className="text-secundario">{total === 1 ? "1 resultado" : `${total} resultados`}</p>;
  }
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3" aria-label="Paginación">
      <p className="text-secundario">
        Página {page} de {totalPages} · {total} resultados
      </p>
      <div className="flex gap-2">
        {page > 1 ? (
          <Link className={buttonClass("secondary")} href={buildHref(path, { ...params, page: page - 1 })}>
            Anterior
          </Link>
        ) : null}
        {page < totalPages ? (
          <Link className={buttonClass("secondary")} href={buildHref(path, { ...params, page: page + 1 })}>
            Siguiente
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
