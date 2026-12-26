"use client";

import { useActionState, useId, useRef } from "react";
import { type FormState, initialFormState } from "@/ui/lib/form-state";
import { SubmitButton } from "@/ui/components/submit-button";
import { buttonClass, ClassNames } from "@/ui/lib/class-names";

/** Botón que pide confirmación en un diálogo antes de ejecutar una acción irreversible. */
export function ConfirmAction({
  triggerLabel,
  title,
  description,
  confirmLabel,
  pendingLabel,
  action,
}: {
  triggerLabel: string;
  title: string;
  description: string;
  confirmLabel: string;
  pendingLabel: string;
  action: (previous: FormState) => Promise<FormState>;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, formAction] = useActionState(action, initialFormState);
  const titleId = useId();
  return (
    <>
      <button type="button" className={buttonClass("ghost-danger", "compact")} onClick={() => dialogRef.current?.showModal()}>
        {triggerLabel}
      </button>
      <dialog ref={dialogRef} className="m-auto w-[min(100%-2rem,30rem)] rounded-bloque border border-borde bg-superficie p-6 text-cuerpo backdrop:bg-noche/55" aria-labelledby={titleId}>
        <h2 id={titleId} className="text-xl font-bold text-noche">
          {title}
        </h2>
        <p className="mt-2">{description}</p>
        {state.status === "error" ? (
          <p className={`${ClassNames.fieldError} mt-2`} role="alert">
            {state.message}
          </p>
        ) : null}
        <form action={formAction} className="mt-6 flex flex-wrap justify-end gap-3">
          <button type="button" className={buttonClass("secondary")} onClick={() => dialogRef.current?.close()}>
            Cancelar
          </button>
          <SubmitButton label={confirmLabel} pendingLabel={pendingLabel} variant="danger" />
        </form>
      </dialog>
    </>
  );
}
