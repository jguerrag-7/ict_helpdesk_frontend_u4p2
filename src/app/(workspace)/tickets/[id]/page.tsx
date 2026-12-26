import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type ReactNode, Suspense } from "react";
import { ForbiddenError } from "@/modules/shared/domain/errors";
import { isAssignable } from "@/modules/tickets/domain/ticket";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { LoadingBlock } from "@/ui/components/loading-block";
import { Notice } from "@/ui/components/notice";
import { PageHeader } from "@/ui/components/page-header";
import { Pagination } from "@/ui/components/pagination";
import { AssignTicketForm, ChangeStatusForm, TicketCommentForm } from "@/ui/components/ticket-detail-forms";
import { TicketStatusBadge } from "@/ui/components/ticket-status-badge";
import { ClassNames } from "@/ui/lib/class-names";
import { runQuery } from "@/ui/lib/error-routing";
import { formatDateTime } from "@/ui/lib/format";
import { parseId, type RawSearchParams, readPage, readParam } from "@/ui/lib/search-params";
import { getContainer, getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Detalle del ticket" };

const COMMENTS_LIMIT = 100;

const NOTICES: Record<string, string> = {
  created: "Creamos el ticket. Un supervisor lo asignará a un técnico.",
  assigned: "Asignamos el ticket.",
  status: "Actualizamos el estado del ticket.",
  commented: "Agregamos tu comentario.",
};

interface TicketPageProps {
  readonly params: Promise<{ id: string }>;
  readonly searchParams: Promise<RawSearchParams>;
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-secundario">{label}</dt>
      <dd className="font-medium wrap-anywhere text-noche">{children}</dd>
    </div>
  );
}

async function TicketContent({ params, searchParams }: TicketPageProps) {
  const id = parseId((await params).id);
  if (id === null) {
    notFound();
  }
  const query = await searchParams;
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.tickets.read) {
    return <ForbiddenNotice />;
  }
  const container = await getContainer();
  let ticket;
  let comments;
  try {
    [ticket, comments] = await runQuery(() =>
      Promise.all([
        container.tickets.get.execute(id),
        container.tickets.listComments.execute(id, { page: readPage(query), pageSize: COMMENTS_LIMIT }),
      ]),
    );
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return <ForbiddenNotice />;
    }
    throw error;
  }
  const canAssign = profile.permissions.tickets.assign && isAssignable(ticket);
  const technicians = canAssign
    ? (await runQuery(() => container.users.list.execute({ role: "technician", pageSize: 100 }))).items
        .filter((account) => account.isActive)
        .map((account) => ({ id: account.id, name: account.fullName || account.username }))
    : [];
  const notice = NOTICES[readParam(query, "notice")];
  return (
    <>
      <PageHeader title={ticket.title} description={`Ticket #${ticket.id}`} />
      {notice ? <Notice tone="success">{notice}</Notice> : null}
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-6 max-xl:order-2">
          <section aria-labelledby="description-title" className={ClassNames.card}>
            <h2 id="description-title" className={ClassNames.titleCard}>
              Descripción
            </h2>
            <p className="wrap-anywhere whitespace-pre-wrap">{ticket.description}</p>
          </section>
          <section aria-labelledby="comments-title" className={`${ClassNames.card} gap-4`}>
            <h2 id="comments-title" className={ClassNames.titleCard}>
              Comentarios ({comments.total})
            </h2>
            {comments.items.length === 0 ? (
              <p className="text-secundario">Todavía no hay comentarios.</p>
            ) : (
              <ol className="flex flex-col gap-4">
                {comments.items.map((comment) => (
                  <li key={comment.id} className="rounded-campo bg-pagina px-4 py-3">
                    <p className="font-semibold text-noche">
                      {comment.author.name}{" "}
                      <span className="text-xs font-normal text-secundario">{formatDateTime(comment.createdAt)}</span>
                    </p>
                    <p className="mt-1 wrap-anywhere whitespace-pre-wrap">{comment.body}</p>
                  </li>
                ))}
              </ol>
            )}
            {comments.totalPages > 1 ? (
              <Pagination
                path={`/tickets/${ticket.id}`}
                page={comments.page}
                totalPages={comments.totalPages}
                total={comments.total}
                params={{}}
              />
            ) : null}
            {ticket.status === "closed" ? (
              <p className="text-secundario">El ticket está cerrado y ya no admite comentarios.</p>
            ) : (
              <TicketCommentForm key={comments.total} ticketId={ticket.id} />
            )}
          </section>
        </div>
        <aside aria-label="Datos y acciones del ticket" className="flex flex-col gap-6">
          <section className={`${ClassNames.card} gap-4`}>
            <dl className="flex flex-col gap-4 max-xl:grid max-xl:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
              <Detail label="Estado">
                <TicketStatusBadge status={ticket.status} />
              </Detail>
              <Detail label="Prioridad">{ticket.priority.name}</Detail>
              <Detail label="Categoría">{ticket.category.name}</Detail>
              <Detail label="Solicitante">{ticket.requester.name}</Detail>
              <Detail label="Técnico">{ticket.assignedTo?.name ?? "Sin asignar"}</Detail>
              <Detail label="Creado">{formatDateTime(ticket.createdAt)}</Detail>
              {ticket.resolvedAt ? <Detail label="Resuelto">{formatDateTime(ticket.resolvedAt)}</Detail> : null}
              {ticket.closedAt ? <Detail label="Cerrado">{formatDateTime(ticket.closedAt)}</Detail> : null}
            </dl>
            {ticket.nextStatus ? <ChangeStatusForm key={ticket.nextStatus} ticketId={ticket.id} nextStatus={ticket.nextStatus} /> : null}
          </section>
          {canAssign ? (
            <section aria-labelledby="assign-title" className={`${ClassNames.card} gap-4`}>
              <h2 id="assign-title" className={ClassNames.titleCard}>
                Asignación
              </h2>
              {technicians.length === 0 ? (
                <p className="text-secundario">No hay técnicos activos. Crea o activa una cuenta con ese rol.</p>
              ) : (
                <AssignTicketForm
                  key={ticket.assignedTo?.id ?? "none"}
                  ticketId={ticket.id}
                  technicians={technicians}
                  assignedId={ticket.assignedTo?.id ?? null}
                />
              )}
            </section>
          ) : null}
        </aside>
      </div>
    </>
  );
}

/** Detalle de un ticket con sus comentarios y las acciones que permite el rol. */
export default function TicketPage({ params, searchParams }: TicketPageProps) {
  return (
    <div className="flex flex-col gap-6">
      <p>
        <Link href="/tickets" className="font-semibold text-azul underline">
          Volver a los tickets
        </Link>
      </p>
      <Suspense fallback={<LoadingBlock />}>
        <TicketContent params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
