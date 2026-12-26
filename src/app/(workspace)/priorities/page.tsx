import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ForbiddenError } from "@/modules/shared/domain/errors";
import { deletePriorityAction } from "@/ui/actions/priority-actions";
import { ConfirmAction } from "@/ui/components/confirm-action";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { LoadingBlock } from "@/ui/components/loading-block";
import { Notice } from "@/ui/components/notice";
import { PageHeader } from "@/ui/components/page-header";
import { Pagination } from "@/ui/components/pagination";
import { SearchBar } from "@/ui/components/search-bar";
import { StatusBadge } from "@/ui/components/status-badge";
import { buttonClass, ClassNames } from "@/ui/lib/class-names";
import { runQuery } from "@/ui/lib/error-routing";
import { formatDateTime } from "@/ui/lib/format";
import { type RawSearchParams, readPage, readParam } from "@/ui/lib/search-params";
import { getContainer, getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Prioridades" };

const NOTICES: Record<string, string> = {
  created: "Creamos la prioridad. Ya está disponible en el listado.",
  updated: "Guardamos los cambios de la prioridad.",
  deleted: "Eliminamos la prioridad.",
};

const STATUS_FILTERS: Record<string, boolean | undefined> = { active: true, inactive: false };

async function PrioritiesContent({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const profile = await runQuery(getCurrentProfile);
  const permissions = profile.permissions.priorities;
  if (!permissions.read) {
    return <ForbiddenNotice />;
  }
  const search = readParam(params, "search");
  const status = permissions.update ? readParam(params, "status") : "";
  const page = readPage(params);
  const container = await getContainer();
  let result;
  try {
    result = await runQuery(() =>
      container.priorities.list.execute({ search, page, isActive: STATUS_FILTERS[status], ordering: "id" }),
    );
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return <ForbiddenNotice />;
    }
    throw error;
  }
  const notice = NOTICES[readParam(params, "notice")];
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Prioridades"
        description={
          permissions.create
            ? "Crea y actualiza las prioridades con las que se atienden las solicitudes."
            : "Consulta las prioridades con las que se atienden las solicitudes."
        }
        action={
          permissions.create ? (
            <Link href="/priorities/new" className={buttonClass("primary")}>
              Nueva prioridad
            </Link>
          ) : undefined
        }
      />
      {notice ? <Notice tone="success">{notice}</Notice> : null}
      <SearchBar action="/priorities" search={search} placeholder="Ej.: Alta">
        {permissions.update ? (
          <div className={ClassNames.filterField}>
            <label htmlFor="status" className={ClassNames.fieldLabel}>
              Estado
            </label>
            <select key={status} id="status" name="status" defaultValue={status} className={ClassNames.input}>
              <option value="">Todas</option>
              <option value="active">Activas</option>
              <option value="inactive">Inactivas</option>
            </select>
          </div>
        ) : null}
      </SearchBar>
      {result.items.length === 0 ? (
        <div className={ClassNames.emptyState}>
          <p className={ClassNames.titleCard}>No hay prioridades para mostrar</p>
          <p className="text-secundario">
            {search || status ? "Prueba con otra búsqueda o quita los filtros." : "Cuando se cree una prioridad, aparecerá aquí."}
          </p>
        </div>
      ) : (
        <div className={ClassNames.tableWrapper}>
          <table className={ClassNames.table}>
            <caption className="sr-only">Listado de prioridades</caption>
            <thead>
              <tr>
                <th scope="col" className={ClassNames.headCell}>Nombre</th>
                <th scope="col" className={ClassNames.headCell}>Descripción</th>
                <th scope="col" className={ClassNames.headCell}>Estado</th>
                {permissions.update ? <th scope="col" className={ClassNames.headCell}>Última actualización</th> : null}
                {permissions.update || permissions.delete ? <th scope="col" className={ClassNames.headCell}>Acciones</th> : null}
              </tr>
            </thead>
            <tbody className={ClassNames.tableBody}>
              {result.items.map((priority) => (
                <tr key={priority.id}>
                  <th scope="row" className={ClassNames.rowHeader}>{priority.name}</th>
                  <td className={`${ClassNames.cell} max-w-90`}>{priority.description || <span className="text-secundario">Sin descripción</span>}</td>
                  <td className={ClassNames.cell}>
                    <StatusBadge active={priority.isActive} activeLabel="Activa" inactiveLabel="Inactiva" />
                  </td>
                  {permissions.update ? (
                    <td className={ClassNames.cell}>
                      <span>{formatDateTime(priority.updatedAt)}</span>
                      {priority.updatedByName ? <span className={ClassNames.cellMeta}>por {priority.updatedByName}</span> : null}
                    </td>
                  ) : null}
                  {permissions.update || permissions.delete ? (
                    <td className={ClassNames.cell}>
                      <div className={ClassNames.rowActions}>
                        {permissions.update ? (
                          <Link href={`/priorities/${priority.id}/edit`} className={buttonClass("secondary", "compact")}>
                            Editar<span className="sr-only"> {priority.name}</span>
                          </Link>
                        ) : null}
                        {permissions.delete ? (
                          <ConfirmAction
                            triggerLabel="Eliminar"
                            title={`¿Eliminar la prioridad «${priority.name}»?`}
                            description="La prioridad se borrará de forma definitiva. Si solo quieres ocultarla, edítala y desmarca «Prioridad activa»."
                            confirmLabel="Eliminar prioridad"
                            pendingLabel="Eliminando…"
                            action={deletePriorityAction.bind(null, priority.id)}
                          />
                        ) : null}
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        path="/priorities"
        page={result.page}
        totalPages={result.totalPages}
        total={result.total}
        params={{ search, status }}
      />
    </div>
  );
}

/** Listado de prioridades con búsqueda, filtros y acciones según el rol. */
export default function PrioritiesPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <Suspense fallback={<LoadingBlock />}>
      <PrioritiesContent searchParams={searchParams} />
    </Suspense>
  );
}
