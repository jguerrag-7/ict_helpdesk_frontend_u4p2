import Link from "next/link";
import { SharedMessages } from "@/modules/shared/domain/messages";
import { StatusPage } from "@/ui/components/status-page";
import { buttonClass } from "@/ui/lib/class-names";

/** Página que se muestra cuando la dirección no existe. */
export default function NotFound() {
  return (
    <StatusPage eyebrow="Página no encontrada" title="No encontramos esta página" message={SharedMessages.notFound}>
      <Link href="/dashboard" className={buttonClass("primary")}>
        Ir al inicio
      </Link>
    </StatusPage>
  );
}
