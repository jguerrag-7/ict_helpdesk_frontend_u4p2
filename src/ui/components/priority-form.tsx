"use client";

import Link from "next/link";
import { useActionState } from "react";
import { savePriorityAction } from "@/ui/actions/priority-actions";
import { FormField } from "@/ui/components/form-field";
import { Notice } from "@/ui/components/notice";
import { SubmitButton } from "@/ui/components/submit-button";
import { buttonClass, ClassNames } from "@/ui/lib/class-names";
import { initialFormState } from "@/ui/lib/form-state";

/** Valores iniciales del formulario de prioridad. */
export interface PriorityFormValues {
  readonly name: string;
  readonly description: string;
  readonly isActive: boolean;
}

/** Formulario para crear o editar una prioridad. */
export function PriorityForm({ id, initial }: { id: number | null; initial: PriorityFormValues }) {
  const [state, formAction] = useActionState(savePriorityAction.bind(null, id), initialFormState);
  const values = state.values;
  return (
    <form action={formAction} className={ClassNames.form} noValidate>
      {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}
      <FormField id="name" label="Nombre" required hint="Entre 3 y 80 caracteres." errors={state.fieldErrors?.name}>
        {(describedBy, invalid) => (
          <input
            id="name"
            name="name"
            className={ClassNames.input}
            maxLength={80}
            required
            placeholder="Ej.: Alta"
            defaultValue={values?.name ?? initial.name}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <FormField id="description" label="Descripción" hint="Opcional. Hasta 500 caracteres." errors={state.fieldErrors?.description}>
        {(describedBy, invalid) => (
          <textarea
            id="description"
            name="description"
            className={ClassNames.textarea}
            maxLength={500}
            rows={4}
            placeholder="Ej.: El problema impide trabajar a una persona."
            defaultValue={values?.description ?? initial.description}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <div className={ClassNames.checkboxField}>
        <input
          id="is_active"
          name="is_active"
          type="checkbox"
          className={ClassNames.checkbox}
          defaultChecked={values ? values.is_active === "on" : initial.isActive}
        />
        <label htmlFor="is_active">Prioridad activa (visible para todas las personas)</label>
      </div>
      {state.fieldErrors?.is_active ? <p className={ClassNames.fieldError}>{state.fieldErrors.is_active[0]}</p> : null}
      <div className={ClassNames.formActions}>
        <SubmitButton label={id === null ? "Crear prioridad" : "Guardar cambios"} pendingLabel="Guardando…" />
        <Link href="/priorities" className={buttonClass("secondary")}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
