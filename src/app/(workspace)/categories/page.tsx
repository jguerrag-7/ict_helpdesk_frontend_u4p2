import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ForbiddenError } from "@/modules/shared/domain/errors";
import { deleteCategoryAction } from "@/ui/actions/category-actions";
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

export const metadata: Metadata = { title: "Categorías" };

const NOTICES: Record<string, string> = {
  created: "Creamos la categoría. Ya está disponible en el listado.",
  updated: "Guardamos los cambios de la categoría.",
  deleted: "Eliminamos la categoría.",
};

const STATUS_FILTERS: Record<string, boolean | undefined> = { active: true, inactive: false };

async function CategoriesContent({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const profile = await runQuery(getCurrentProfile);
  const permissions = profile.permissions.categories;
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
      container.categories.list.execute({ search, page, isActive: STATUS_FILTERS[status], ordering: "name" }),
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
        title="Categorías"
        description={
          permissions.create
            ? "Crea y actualiza las categorías con las que se clasifican las solicitudes."
            : "Consulta las categorías con las que se clasifican las solicitudes."
        }
        action={
          permissions.create ? (
            <Link href="/categories/new" className={buttonClass("primary")}>
              Nueva categoría
            </Link>
          ) : undefined
        }
      />
      {notice ? <Notice tone="success">{notice}</Notice> : null}
      <SearchBar action="/categories" search={search} placeholder="Ej.: Impresoras">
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
          <p className={ClassNames.titleCard}>No hay categorías para mostrar</p>
          <p className="text-secundario">
            {search || status ? "Prueba con otra búsqueda o quita los filtros." : "Cuando se cree una categoría, aparecerá aquí."}
          </p>
        </div>
      ) : (
        <div className={ClassNames.tableWrapper}>
          <table className={ClassNames.table}>
            <caption className="sr-only">Listado de categorías</caption>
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
              {result.items.map((category) => (
                <tr key={category.id}>
                  <th scope="row" className={ClassNames.rowHeader}>{category.name}</th>
                  <td className={`${ClassNames.cell} max-w-90`}>{category.description || <span className="text-secundario">Sin descripción</span>}</td>
                  <td className={ClassNames.cell}>
                    <StatusBadge active={category.isActive} activeLabel="Activa" inactiveLabel="Inactiva" />
                  </td>
                  {permissions.update ? (
                    <td className={ClassNames.cell}>
                      <span>{formatDateTime(category.updatedAt)}</span>
                      {category.updatedByName ? <span className={ClassNames.cellMeta}>por {category.updatedByName}</span> : null}
                    </td>
                  ) : null}
                  {permissions.update || permissions.delete ? (
                    <td className={ClassNames.cell}>
                      <div className={ClassNames.rowActions}>
                        {permissions.update ? (
                          <Link href={`/categories/${category.id}/edit`} className={buttonClass("secondary", "compact")}>
                            Editar<span className="sr-only"> {category.name}</span>
                          </Link>
                        ) : null}
                        {permissions.delete ? (
                          <ConfirmAction
                            triggerLabel="Eliminar"
                            title={`¿Eliminar la categoría «${category.name}»?`}
                            description="La categoría se borrará de forma definitiva. Si solo quieres ocultarla, edítala y desmarca «Categoría activa»."
                            confirmLabel="Eliminar categoría"
                            pendingLabel="Eliminando…"
                            action={deleteCategoryAction.bind(null, category.id)}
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
        path="/categories"
        page={result.page}
        totalPages={result.totalPages}
        total={result.total}
        params={{ search, status }}
      />
    </div>
  );
}

/** Listado de categorías con búsqueda, filtros y acciones según el rol. */
export default function CategoriesPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <Suspense fallback={<LoadingBlock />}>
      <CategoriesContent searchParams={searchParams} />
    </Suspense>
  );
}
