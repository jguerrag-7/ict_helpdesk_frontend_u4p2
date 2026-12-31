"use client";

import { SharedMessages } from "@/modules/shared/domain/messages";
import { StatusPage } from "@/ui/components/status-page";
import { buttonClass } from "@/ui/lib/class-names";

/** Página que se muestra cuando ocurre un error inesperado. */
export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <StatusPage eyebrow="Algo salió mal" title="No pudimos cargar esta página" message={SharedMessages.unexpected}>
      <button type="button" className={buttonClass("primary")} onClick={retry}>
        Intentar de nuevo
      </button>
    </StatusPage>
  );
}
