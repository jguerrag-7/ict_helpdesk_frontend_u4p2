"use client";

import { useFormStatus } from "react-dom";
import { buttonClass } from "@/ui/lib/class-names";

/** Botón que envía el formulario y avisa mientras se procesa. */
export function SubmitButton({
  label,
  pendingLabel,
  variant = "primary",
  fullWidth = false,
}: {
  label: string;
  pendingLabel: string;
  variant?: "primary" | "danger";
  fullWidth?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={`${buttonClass(variant)} ${fullWidth ? "w-full" : ""}`} disabled={pending} aria-disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}
