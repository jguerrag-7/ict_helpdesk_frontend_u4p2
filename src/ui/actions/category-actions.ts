"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { AuthenticationError } from "@/modules/shared/domain/errors";
import { type FormState, readCheckbox, readText, toErrorState } from "@/ui/lib/form-state";
import { SESSION_EXPIRED_PATH } from "@/ui/lib/error-routing";
import { getContainer } from "@/ui/session/server-session";

/** Crea o actualiza una categoría y vuelve al listado. */
export async function saveCategoryAction(
  id: number | null,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = {
    name: readText(formData, "name"),
    description: readText(formData, "description"),
    is_active: readCheckbox(formData, "is_active") ? "on" : "",
  };
  try {
    const container = await getContainer();
    await container.categories.save.execute(id, {
      name: values.name,
      description: values.description,
      isActive: values.is_active === "on",
    });
  } catch (error) {
    if (error instanceof AuthenticationError) {
      redirect(SESSION_EXPIRED_PATH);
    }
    return toErrorState(error, values);
  }
  revalidatePath("/categories");
  redirect(`/categories?notice=${id === null ? "created" : "updated"}`);
}

/** Elimina una categoría y vuelve al listado. */
export async function deleteCategoryAction(id: number): Promise<FormState> {
  try {
    const container = await getContainer();
    await container.categories.remove.execute(id);
  } catch (error) {
    if (error instanceof AuthenticationError) {
      redirect(SESSION_EXPIRED_PATH);
    }
    return toErrorState(error);
  }
  revalidatePath("/categories");
  redirect("/categories?notice=deleted");
}
