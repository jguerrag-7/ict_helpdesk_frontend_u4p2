import { redirect } from "next/navigation";

/** Envía a la persona al inicio de la aplicación. */
export default function RootPage() {
  redirect("/dashboard");
}
