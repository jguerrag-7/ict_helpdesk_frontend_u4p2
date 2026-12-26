import type { Metadata } from "next";
import { Suspense } from "react";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { FormWithHelp } from "@/ui/components/form-with-help";
import { LoadingBlock } from "@/ui/components/loading-block";
import { Notice } from "@/ui/components/notice";
import { PageHeader } from "@/ui/components/page-header";
import { TicketForm } from "@/ui/components/ticket-form";
import { runQuery } from "@/ui/lib/error-routing";
import { TICKET_HELP } from "@/ui/lib/form-help";
import { getContainer, getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Nuevo ticket" };

const OPTIONS_LIMIT = 100;

async function NewTicketContent() {
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.tickets.create) {
    return <ForbiddenNotice />;
  }
  const container = await getContainer();
  const [categories, priorities] = await runQuery(() =>
    Promise.all([
      container.categories.list.execute({ isActive: true, pageSize: OPTIONS_LIMIT, ordering: "name" }),
      container.priorities.list.execute({ isActive: true, pageSize: OPTIONS_LIMIT, ordering: "id" }),
    ]),
  );
  if (categories.items.length === 0 || priorities.items.length === 0) {
    return (
      <Notice tone="info">
        Para crear un ticket hace falta al menos una categoría y una prioridad activas. Pide a un supervisor que las cree.
      </Notice>
    );
  }
  return (
    <FormWithHelp helpTitle="Consejos" helpItems={TICKET_HELP}>
      <TicketForm
        categories={categories.items.map(({ id, name }) => ({ id, name }))}
        priorities={priorities.items.map(({ id, name }) => ({ id, name }))}
      />
    </FormWithHelp>
  );
}

/** Página para reportar un ticket. */
export default function NewTicketPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Nuevo ticket" description="Cuéntanos el problema para que un técnico pueda ayudarte." />
      <Suspense fallback={<LoadingBlock />}>
        <NewTicketContent />
      </Suspense>
    </div>
  );
}
