import type { Metadata } from "next";
import { Suspense } from "react";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { FormWithHelp } from "@/ui/components/form-with-help";
import { LoadingBlock } from "@/ui/components/loading-block";
import { PageHeader } from "@/ui/components/page-header";
import { UserForm } from "@/ui/components/user-form";
import { runQuery } from "@/ui/lib/error-routing";
import { NEW_ACCOUNT_HELP } from "@/ui/lib/form-help";
import { getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Nueva cuenta" };

async function NewUserContent() {
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.users.create) {
    return <ForbiddenNotice />;
  }
  return (
    <FormWithHelp helpTitle="Roles y contraseña" helpItems={NEW_ACCOUNT_HELP}>
      <UserForm
        id={null}
        isSelf={false}
        initial={{ email: "", username: "", firstName: "", lastName: "", role: "user", isActive: true }}
      />
    </FormWithHelp>
  );
}

/** Página para crear una cuenta. */
export default function NewUserPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Nueva cuenta" description="Comparte la contraseña inicial con la persona por un medio seguro." />
      <Suspense fallback={<LoadingBlock />}>
        <NewUserContent />
      </Suspense>
    </div>
  );
}
