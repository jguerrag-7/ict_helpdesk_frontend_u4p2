"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { AuthenticationError } from "@/modules/shared/domain/errors";
import { type FormState, readCheckbox, readText, toErrorState } from "@/ui/lib/form-state";
import { SESSION_EXPIRED_PATH } from "@/ui/lib/error-routing";
import { getContainer } from "@/ui/session/server-session";

/** Crea o actualiza una cuenta y vuelve al listado. */
export async function saveUserAction(id: number | null, _previous: FormState, formData: FormData): Promise<FormState> {
  const values = {
    email: readText(formData, "email"),
    username: readText(formData, "username"),
    first_name: readText(formData, "first_name"),
    last_name: readText(formData, "last_name"),
    role: readText(formData, "role"),
    is_active: readCheckbox(formData, "is_active") ? "on" : "",
  };
  try {
    const container = await getContainer();
    await container.users.save.execute(id, {
      email: values.email,
      username: values.username,
      firstName: values.first_name,
      lastName: values.last_name,
      role: values.role,
      isActive: values.is_active === "on",
      password: readText(formData, "password"),
      passwordConfirmation: readText(formData, "password_confirmation"),
    });
  } catch (error) {
    if (error instanceof AuthenticationError) {
      redirect(SESSION_EXPIRED_PATH);
    }
    return toErrorState(error, values);
  }
  revalidatePath("/users");
  redirect(`/users?notice=${id === null ? "created" : "updated"}`);
}

/** Desactiva una cuenta y vuelve al listado. */
export async function deactivateUserAction(id: number): Promise<FormState> {
  try {
    const container = await getContainer();
    await container.users.deactivate.execute(id);
  } catch (error) {
    if (error instanceof AuthenticationError) {
      redirect(SESSION_EXPIRED_PATH);
    }
    return toErrorState(error);
  }
  revalidatePath("/users");
  redirect("/users?notice=deactivated");
}
