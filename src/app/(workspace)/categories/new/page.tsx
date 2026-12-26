import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryForm } from "@/ui/components/category-form";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { FormWithHelp } from "@/ui/components/form-with-help";
import { LoadingBlock } from "@/ui/components/loading-block";
import { PageHeader } from "@/ui/components/page-header";
import { runQuery } from "@/ui/lib/error-routing";
import { CATEGORY_HELP } from "@/ui/lib/form-help";
import { getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Nueva categoría" };

async function NewCategoryContent() {
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.categories.create) {
    return <ForbiddenNotice />;
  }
  return (
    <FormWithHelp helpTitle="Consejos" helpItems={CATEGORY_HELP}>
      <CategoryForm id={null} initial={{ name: "", description: "", isActive: true }} />
    </FormWithHelp>
  );
}

/** Página para crear una categoría. */
export default function NewCategoryPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Nueva categoría" description="Las personas usarán esta categoría para clasificar sus solicitudes." />
      <Suspense fallback={<LoadingBlock />}>
        <NewCategoryContent />
      </Suspense>
    </div>
  );
}
