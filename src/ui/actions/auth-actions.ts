"use server";

import { redirect } from "next/navigation";
import { AuthenticationError } from "@/modules/shared/domain/errors";
import { type FormState, readText, toErrorState } from "@/ui/lib/form-state";
import { SESSION_EXPIRED_PATH } from "@/ui/lib/error-routing";
import { safeNextPath } from "@/ui/lib/search-params";
import { clearSessionTokens, getContainer, readSessionTokens, storeSessionTokens } from "@/ui/session/server-session";

/** Inicia sesión y lleva a la persona a la página que pidió o al inicio. */
export async function signInAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const email = readText(formData, "email");
  const nextPath = safeNextPath(readText(formData, "next"));
  try {
    const container = await getContainer();
    const result = await container.auth.signIn.execute(email, readText(formData, "password"));
    await storeSessionTokens(result.tokens);
  } catch (error) {
    return toErrorState(error, { email });
  }
  redirect(nextPath);
}

/** Cierra la sesión en el servidor y en el navegador. */
export async function signOutAction(): Promise<void> {
  const tokens = await readSessionTokens();
  const container = await getContainer();
  await container.auth.signOut.execute(tokens.access, tokens.refresh);
  await clearSessionTokens();
  redirect("/login?notice=signed-out");
}

/** Cambia la contraseña y pide iniciar sesión de nuevo. */
export async function changePasswordAction(_previous: FormState, formData: FormData): Promise<FormState> {
  try {
    const container = await getContainer();
    await container.auth.changePassword.execute(
      readText(formData, "current_password"),
      readText(formData, "new_password"),
      readText(formData, "confirmation"),
    );
  } catch (error) {
    if (error instanceof AuthenticationError) {
      redirect(SESSION_EXPIRED_PATH);
    }
    return toErrorState(error);
  }
  await clearSessionTokens();
  redirect("/login?notice=password-updated");
}
