import Link from "next/link";
import { SharedMessages } from "@/modules/shared/domain/messages";
import { Notice } from "@/ui/components/notice";

/** Aviso para las secciones a las que el rol de la persona no tiene acceso. */
export function ForbiddenNotice() {
  return (
    <div className="flex flex-col gap-4">
      <Notice tone="info">{SharedMessages.forbidden}</Notice>
      <p>
        <Link href="/dashboard" className="font-semibold text-azul underline">
          Volver al inicio
        </Link>
      </p>
    </div>
  );
}
