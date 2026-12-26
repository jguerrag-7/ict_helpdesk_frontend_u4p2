import type { Metadata } from "next";
import { Suspense } from "react";
import { PriorityForm } from "@/ui/components/priority-form";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { FormWithHelp } from "@/ui/components/form-with-help";
import { LoadingBlock } from "@/ui/components/loading-block";
import { PageHeader } from "@/ui/components/page-header";
import { runQuery } from "@/ui/lib/error-routing";
import { PRIORITY_HELP } from "@/ui/lib/form-help";
import { getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Nueva prioridad" };

async function NewPriorityContent() {
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.priorities.create) {
    return <ForbiddenNotice />;
  }
  return (
    <FormWithHelp helpTitle="Consejos" helpItems={PRIORITY_HELP}>
      <PriorityForm id={null} initial={{ name: "", description: "", isActive: true }} />
    </FormWithHelp>
  );
}

/** Página para crear una prioridad. */
export default function NewPriorityPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Nueva prioridad" description="Las personas usarán esta prioridad para indicar la urgencia de sus solicitudes." />
      <Suspense fallback={<LoadingBlock />}>
        <NewPriorityContent />
      </Suspense>
    </div>
  );
}
