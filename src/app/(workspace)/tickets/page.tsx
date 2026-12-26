import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ForbiddenError } from "@/modules/shared/domain/errors";
import { isTicketStatus, TicketStatuses, TicketStatusLabels } from "@/modules/tickets/domain/ticket";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { LoadingBlock } from "@/ui/components/loading-block";
import { PageHeader } from "@/ui/components/page-header";
import { Pagination } from "@/ui/components/pagination";
import { SearchBar } from "@/ui/components/search-bar";
import { TicketStatusBadge } from "@/ui/components/ticket-status-badge";
import { buttonClass, ClassNames } from "@/ui/lib/class-names";
import { runQuery } from "@/ui/lib/error-routing";
import { formatDateTime } from "@/ui/lib/format";
import { parseId, type RawSearchParams, readPage, readParam } from "@/ui/lib/search-params";
import { getContainer, getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Tickets" };

const UNASSIGNED = "none";

async function TicketsContent({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const profile = await runQuery(getCurrentProfile);
  const permissions = profile.permissions.tickets;
  if (!permissions.read) {
    return <ForbiddenNotice />;
  }
  const search = readParam(params, "search");
  const statusParam = readParam(params, "status");
  const status = isTicketStatus(statusParam) ? statusParam : undefined;
  const priorityId = parseId(readParam(params, "priority")) ?? undefined;
  const priority = priorityId === undefined ? "" : String(priorityId);
  const assigned = permissions.assign && readParam(params, "assigned") === UNASSIGNED ? UNASSIGNED : "";
  const page = readPage(params);
  const container = await getContainer();
  let result;
  let priorities;
  try {
    [result, priorities] = await runQuery(() =>
      Promise.all([
        container.tickets.list.execute({ search, status, priorityId, unassigned: assigned === UNASSIGNED, page }),
        container.priorities.list.execute({ pageSize: 100, ordering: "id" }),
      ]),
    );
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return <ForbiddenNotice />;
    }
    throw error;
  }
  const filtered = Boolean(search || status || priority || assigned);
  const showRequester = !permissions.create;
  const description = profile.menu.find((entry) => entry.key === "tickets")?.description;
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Tickets"
        description={description}
        action={
          permissions.create ? (
            <Link href="/tickets/new" className={buttonClass("primary")}>
              Nuevo ticket
            </Link>
          ) : undefined
        }
      />
      <SearchBar action="/tickets" search={search} placeholder="Ej.: impresora">
        <div className={ClassNames.filterField}>
          <label htmlFor="status" className={ClassNames.fieldLabel}>
            Estado
          </label>
          <select key={status ?? ""} id="status" name="status" defaultValue={status ?? ""} className={ClassNames.input}>
            <option value="">Todos</option>
            {TicketStatuses.map((item) => (
              <option key={item} value={item}>
                {TicketStatusLabels[item]}
              </option>
            ))}
          </select>
        </div>
        <div className={ClassNames.filterField}>
          <label htmlFor="priority" className={ClassNames.fieldLabel}>
            Prioridad
          </label>
          <select key={priority} id="priority" name="priority" defaultValue={priority} className={ClassNames.input}>
            <option value="">Todas</option>
            {priorities.items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        {permissions.assign ? (
          <div className={ClassNames.filterField}>
            <label htmlFor="assigned" className={ClassNames.fieldLabel}>
              Asignación
            </label>
            <select key={assigned} id="assigned" name="assigned" defaultValue={assigned} className={ClassNames.input}>
              <option value="">Todos</option>
              <option value={UNASSIGNED}>Sin asignar</option>
            </select>
          </div>
        ) : null}
      </SearchBar>
      {result.items.length === 0 ? (
        <div className={ClassNames.emptyState}>
          <p className={ClassNames.titleCard}>No hay tickets para mostrar</p>
          <p className="text-secundario">
            {filtered
              ? "Prueba con otra búsqueda o quita los filtros."
              : permissions.create
                ? "Cuando reportes un problema, aparecerá aquí."
                : "Cuando haya tickets para ti, aparecerán aquí."}
          </p>
        </div>
      ) : (
        <div className={ClassNames.tableWrapper}>
          <table className={ClassNames.table}>
            <caption className="sr-only">Listado de tickets</caption>
            <thead>
              <tr>
                <th scope="col" className={ClassNames.headCell}>Ticket</th>
                <th scope="col" className={ClassNames.headCell}>Estado</th>
                <th scope="col" className={ClassNames.headCell}>Prioridad</th>
                <th scope="col" className={ClassNames.headCell}>Categoría</th>
                {showRequester ? <th scope="col" className={ClassNames.headCell}>Solicitante</th> : null}
                <th scope="col" className={ClassNames.headCell}>Técnico</th>
                <th scope="col" className={ClassNames.headCell}>Creado</th>
              </tr>
            </thead>
            <tbody className={ClassNames.tableBody}>
              {result.items.map((ticket) => (
                <tr key={ticket.id}>
                  <th scope="row" className={`${ClassNames.rowHeader} min-w-50 wrap-anywhere`}>
                    <Link href={`/tickets/${ticket.id}`} className="text-azul underline">
                      {ticket.title}
                    </Link>
                    <span className={ClassNames.cellMeta}>#{ticket.id}</span>
                  </th>
                  <td className={ClassNames.cell}>
                    <TicketStatusBadge status={ticket.status} />
                  </td>
                  <td className={ClassNames.cell}>{ticket.priority.name}</td>
                  <td className={ClassNames.cell}>{ticket.category.name}</td>
                  {showRequester ? <td className={ClassNames.cell}>{ticket.requester.name}</td> : null}
                  <td className={ClassNames.cell}>
                    {ticket.assignedTo?.name ?? <span className="text-secundario">Sin asignar</span>}
                  </td>
                  <td className={ClassNames.cell}>{formatDateTime(ticket.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        path="/tickets"
        page={result.page}
        totalPages={result.totalPages}
        total={result.total}
        params={{ search, status, priority, assigned }}
      />
    </div>
  );
}

/** Listado de tickets que la persona puede ver, con búsqueda y filtros. */
export default function TicketsPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <Suspense fallback={<LoadingBlock />}>
      <TicketsContent searchParams={searchParams} />
    </Suspense>
  );
}
