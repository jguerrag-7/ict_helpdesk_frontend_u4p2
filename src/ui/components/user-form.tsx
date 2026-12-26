"use client";

import Link from "next/link";
import { useActionState } from "react";
import { RoleLabels, Roles } from "@/modules/auth/domain/role";
import { saveUserAction } from "@/ui/actions/user-actions";
import { FormField } from "@/ui/components/form-field";
import { Notice } from "@/ui/components/notice";
import { SubmitButton } from "@/ui/components/submit-button";
import { buttonClass, ClassNames } from "@/ui/lib/class-names";
import { initialFormState } from "@/ui/lib/form-state";

/** Valores iniciales del formulario de cuenta. */
export interface UserFormValues {
  readonly email: string;
  readonly username: string;
  readonly firstName: string;
  readonly lastName: string;
  /** Rol actual, o texto vacío si la cuenta no tiene ninguno. */
  readonly role: string;
  readonly isActive: boolean;
}

const PASSWORD_HINT = "Al menos 10 caracteres.";

/** Formulario para crear o editar una cuenta. */
export function UserForm({
  id,
  initial,
  isSelf,
}: {
  id: number | null;
  initial: UserFormValues;
  isSelf: boolean;
}) {
  const [state, formAction] = useActionState(saveUserAction.bind(null, id), initialFormState);
  const values = state.values;
  const errors = state.fieldErrors ?? {};
  return (
    <form action={formAction} className={ClassNames.form} noValidate>
      {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}
      <div className={ClassNames.formGrid}>
        <FormField id="first_name" label="Nombre" errors={errors.first_name}>
          {(describedBy, invalid) => (
            <input
              id="first_name"
              name="first_name"
              className={ClassNames.input}
              autoComplete="off"
              defaultValue={values?.first_name ?? initial.firstName}
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </FormField>
        <FormField id="last_name" label="Apellido" errors={errors.last_name}>
          {(describedBy, invalid) => (
            <input
              id="last_name"
              name="last_name"
              className={ClassNames.input}
              autoComplete="off"
              defaultValue={values?.last_name ?? initial.lastName}
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </FormField>
      </div>
      <div className={ClassNames.formGrid}>
        <FormField id="email" label="Correo electrónico" required hint="Con este correo iniciará sesión." errors={errors.email}>
          {(describedBy, invalid) => (
            <input
              id="email"
              name="email"
              type="email"
              className={ClassNames.input}
              autoComplete="off"
              required
              placeholder="Ej.: nombre@empresa.com"
              defaultValue={values?.email ?? initial.email}
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </FormField>
        <FormField id="username" label="Nombre de usuario" required hint="Sin espacios. Ej.: maria.lopez" errors={errors.username}>
          {(describedBy, invalid) => (
            <input
              id="username"
              name="username"
              className={ClassNames.input}
              autoComplete="off"
              required
              defaultValue={values?.username ?? initial.username}
              aria-describedby={describedBy}
              aria-invalid={invalid}
            />
          )}
        </FormField>
      </div>
      <FormField
        id="role"
        label="Rol"
        required
        hint={isSelf ? "No puedes cambiar tu propio rol." : undefined}
        errors={errors.role}
      >
        {(describedBy, invalid) => (
          <select
            key={values?.role ?? initial.role}
            id="role"
            name="role"
            className={ClassNames.input}
            required
            disabled={isSelf}
            defaultValue={values?.role ?? initial.role}
            aria-describedby={describedBy}
            aria-invalid={invalid}
          >
            {initial.role ? null : <option value="">Elige un rol</option>}
            {Roles.map((role) => (
              <option key={role} value={role}>
                {RoleLabels[role]}
              </option>
            ))}
          </select>
        )}
      </FormField>
      {isSelf ? <input type="hidden" name="role" value={initial.role} /> : null}
      {id === null ? (
        <div className={ClassNames.formGrid}>
          <FormField id="password" label="Contraseña inicial" required hint={PASSWORD_HINT} errors={errors.password}>
            {(describedBy, invalid) => (
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                className={ClassNames.input}
                required
                aria-describedby={describedBy}
                aria-invalid={invalid}
              />
            )}
          </FormField>
          <FormField id="password_confirmation" label="Confirma la contraseña" required hint="Escríbela otra vez." errors={errors.password_confirmation}>
            {(describedBy, invalid) => (
              <input
                id="password_confirmation"
                name="password_confirmation"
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
      ) : null}
      <div className={ClassNames.checkboxField}>
        <input
          id="is_active"
          name="is_active"
          type="checkbox"
          className={ClassNames.checkbox}
          disabled={isSelf}
          defaultChecked={values ? values.is_active === "on" : initial.isActive}
        />
        <label htmlFor="is_active">Cuenta activa (puede iniciar sesión)</label>
      </div>
      {isSelf ? <input type="hidden" name="is_active" value="on" /> : null}
      {errors.is_active ? <p className={ClassNames.fieldError}>{errors.is_active[0]}</p> : null}
      <div className={ClassNames.formActions}>
        <SubmitButton label={id === null ? "Crear cuenta" : "Guardar cambios"} pendingLabel="Guardando…" />
        <Link href="/users" className={buttonClass("secondary")}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
