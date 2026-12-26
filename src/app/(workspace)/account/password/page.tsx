import type { Metadata } from "next";
import { ChangePasswordForm } from "@/ui/components/change-password-form";
import { FormWithHelp } from "@/ui/components/form-with-help";
import { PageHeader } from "@/ui/components/page-header";
import { PASSWORD_HELP } from "@/ui/lib/form-help";

export const metadata: Metadata = { title: "Cambiar contraseña" };

/** Página para cambiar la contraseña de la cuenta en sesión. */
export default function ChangePasswordPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Cambiar contraseña" description="Elige una contraseña segura que no uses en otros servicios." />
      <FormWithHelp helpTitle="Antes de cambiarla" helpItems={PASSWORD_HELP}>
        <ChangePasswordForm />
      </FormWithHelp>
    </div>
  );
}
