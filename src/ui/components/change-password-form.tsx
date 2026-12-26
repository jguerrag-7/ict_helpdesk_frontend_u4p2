"use client";

import { useActionState } from "react";
import { changePasswordAction } from "@/ui/actions/auth-actions";
import { FormField } from "@/ui/components/form-field";
import { Notice } from "@/ui/components/notice";
import { SubmitButton } from "@/ui/components/submit-button";
import { ClassNames } from "@/ui/lib/class-names";
import { initialFormState } from "@/ui/lib/form-state";

const PASSWORD_HINT = "Al menos 10 caracteres.";

/** Formulario para cambiar la contraseña de la cuenta en sesión. */
export function ChangePasswordForm() {
  const [state, formAction] = useActionState(changePasswordAction, initialFormState);
  return (
    <form action={formAction} className={ClassNames.form} noValidate>
      {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}
      <FormField id="current_password" label="Contraseña actual" required errors={state.fieldErrors?.current_password}>
        {(describedBy, invalid) => (
          <input
            id="current_password"
            name="current_password"
            type="password"
            autoComplete="current-password"
            className={ClassNames.input}
            required
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <div className={ClassNames.formGrid}>
        <FormField
          id="new_password"
          label="Nueva contraseña"
          required
          hint={PASSWORD_HINT}
          errors={state.fieldErrors?.new_password}
        >
          {(describedBy, invalid) => (
            <input
              id="new_password"
              name="new_password"
              type="password"
              autoComplete="new-password"
              className={ClassNames.input}
              required
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </FormField>
        <FormField id="confirmation" label="Confirma la nueva contraseña" required hint="Escríbela otra vez." errors={state.fieldErrors?.confirmation}>
          {(describedBy, invalid) => (
            <input
              id="confirmation"
              name="confirmation"
              type="password"
              autoComplete="new-password"
              className={ClassNames.input}
              required
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </FormField>
      </div>
      <p className="text-secundario xl:hidden">Al guardar, cerraremos tu sesión en todos tus dispositivos y volverás a iniciar sesión.</p>
      <div>
        <SubmitButton label="Cambiar contraseña" pendingLabel="Guardando…" />
      </div>
    </form>
  );
}
