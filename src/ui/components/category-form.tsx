"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveCategoryAction } from "@/ui/actions/category-actions";
import { FormField } from "@/ui/components/form-field";
import { Notice } from "@/ui/components/notice";
import { SubmitButton } from "@/ui/components/submit-button";
import { buttonClass, ClassNames } from "@/ui/lib/class-names";
import { initialFormState } from "@/ui/lib/form-state";

/** Valores iniciales del formulario de categoría. */
export interface CategoryFormValues {
  readonly name: string;
  readonly description: string;
  readonly isActive: boolean;
}

/** Formulario para crear o editar una categoría. */
export function CategoryForm({ id, initial }: { id: number | null; initial: CategoryFormValues }) {
  const [state, formAction] = useActionState(saveCategoryAction.bind(null, id), initialFormState);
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
            placeholder="Ej.: Impresoras"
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
            placeholder="Ej.: Problemas para imprimir o escanear documentos."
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
        <label htmlFor="is_active">Categoría activa (visible para todas las personas)</label>
      </div>
      {state.fieldErrors?.is_active ? <p className={ClassNames.fieldError}>{state.fieldErrors.is_active[0]}</p> : null}
      <div className={ClassNames.formActions}>
        <SubmitButton label={id === null ? "Crear categoría" : "Guardar cambios"} pendingLabel="Guardando…" />
        <Link href="/categories" className={buttonClass("secondary")}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
