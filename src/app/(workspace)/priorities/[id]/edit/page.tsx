import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ForbiddenError } from "@/modules/shared/domain/errors";
import { PriorityForm } from "@/ui/components/priority-form";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { FormWithHelp } from "@/ui/components/form-with-help";
import { LoadingBlock } from "@/ui/components/loading-block";
import { PageHeader } from "@/ui/components/page-header";
import { formatDateTime } from "@/ui/lib/format";
import { runQuery } from "@/ui/lib/error-routing";
import { PRIORITY_HELP } from "@/ui/lib/form-help";
import { parseId } from "@/ui/lib/search-params";
import { getContainer, getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Editar prioridad" };

async function EditPriorityContent({ params }: { params: Promise<{ id: string }> }) {
  const id = parseId((await params).id);
  if (id === null) {
    notFound();
  }
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.priorities.update) {
    return <ForbiddenNotice />;
  }
  const container = await getContainer();
  let priority;
  try {
    priority = await runQuery(() => container.priorities.get.execute(id));
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return <ForbiddenNotice />;
    }
    throw error;
  }
  return (
    <>
      <p className="text-secundario">
        Creada el {formatDateTime(priority.createdAt)}
        {priority.createdByName ? ` por ${priority.createdByName}` : ""} · Última actualización el{" "}
        {formatDateTime(priority.updatedAt)}
        {priority.updatedByName ? ` por ${priority.updatedByName}` : ""}.
      </p>
      <FormWithHelp helpTitle="Consejos" helpItems={PRIORITY_HELP}>
        <PriorityForm
          id={priority.id}
          initial={{ name: priority.name, description: priority.description, isActive: priority.isActive }}
        />
      </FormWithHelp>
    </>
  );
}

/** Página para editar una prioridad existente. */
export default function EditPriorityPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Editar prioridad" />
      <Suspense fallback={<LoadingBlock />}>
        <EditPriorityContent params={params} />
      </Suspense>
    </div>
  );
}
