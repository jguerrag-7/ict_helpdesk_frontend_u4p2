"use client";

import { useActionState } from "react";
import { signInAction } from "@/ui/actions/auth-actions";
import { FormField } from "@/ui/components/form-field";
import { Notice } from "@/ui/components/notice";
import { SubmitButton } from "@/ui/components/submit-button";
import { ClassNames } from "@/ui/lib/class-names";
import { initialFormState } from "@/ui/lib/form-state";

/** Formulario para iniciar sesión con correo electrónico y contraseña. */
export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction] = useActionState(signInAction, initialFormState);
  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}
      <input type="hidden" name="next" value={nextPath} />
      <FormField id="email" label="Correo electrónico" required errors={state.fieldErrors?.email}>
        {(describedBy, invalid) => (
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Ej.: nombre@empresa.com"
            className={ClassNames.input}
            required
            defaultValue={state.values?.email}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <FormField id="password" label="Contraseña" required errors={state.fieldErrors?.password}>
        {(describedBy, invalid) => (
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            className={ClassNames.input}
            required
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <SubmitButton label="Iniciar sesión" pendingLabel="Iniciando sesión…" fullWidth />
    </form>
  );
}
