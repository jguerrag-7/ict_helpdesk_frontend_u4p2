"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { NamedReference } from "@/modules/tickets/domain/ticket";
import { createTicketAction } from "@/ui/actions/ticket-actions";
import { FormField } from "@/ui/components/form-field";
import { Notice } from "@/ui/components/notice";
import { SubmitButton } from "@/ui/components/submit-button";
import { buttonClass, ClassNames } from "@/ui/lib/class-names";
import { initialFormState } from "@/ui/lib/form-state";

/** Formulario para reportar un ticket. */
export function TicketForm({ categories, priorities }: { categories: NamedReference[]; priorities: NamedReference[] }) {
  const [state, formAction] = useActionState(createTicketAction, initialFormState);
  const values = state.values;
  const selects = [
    { name: "category", label: "Categoría", placeholder: "Elige una categoría", options: categories },
    { name: "priority", label: "Prioridad", placeholder: "Elige una prioridad", options: priorities },
  ];
  return (
    <form action={formAction} className={ClassNames.form} noValidate>
      {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}
      <FormField id="title" label="Título" required hint="Entre 5 y 120 caracteres." errors={state.fieldErrors?.title}>
        {(describedBy, invalid) => (
          <input
            id="title"
            name="title"
            className={ClassNames.input}
            maxLength={120}
            required
            placeholder="Ej.: La impresora del segundo piso no imprime"
            defaultValue={values?.title}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <FormField id="description" label="Descripción" required hint="Hasta 2000 caracteres." errors={state.fieldErrors?.description}>
        {(describedBy, invalid) => (
          <textarea
            id="description"
            name="description"
            className={ClassNames.textarea}
            maxLength={2000}
            rows={6}
            required
            placeholder="Ej.: Desde esta mañana la impresora muestra «Sin papel», pero la bandeja está llena."
            defaultValue={values?.description}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          />
        )}
      </FormField>
      <div className={ClassNames.formGrid}>
        {selects.map((select) => (
          <FormField key={select.name} id={select.name} label={select.label} required errors={state.fieldErrors?.[select.name]}>
            {(describedBy, invalid) => (
              <select
                key={values?.[select.name] ?? ""}
                id={select.name}
                name={select.name}
                className={ClassNames.input}
                required
                defaultValue={values?.[select.name] ?? ""}
                aria-describedby={describedBy}
                aria-invalid={invalid}
              >
                <option value="">{select.placeholder}</option>
                {select.options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            )}
          </FormField>
        ))}
      </div>
      <div className={ClassNames.formActions}>
        <SubmitButton label="Crear ticket" pendingLabel="Creando…" />
        <Link href="/tickets" className={buttonClass("secondary")}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
