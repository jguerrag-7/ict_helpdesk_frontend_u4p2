"use client";

import Link from "next/link";
import { signOutAction } from "@/ui/actions/auth-actions";
import { MenuIcon } from "@/ui/components/menu-icon";
import { buttonClass } from "@/ui/lib/class-names";
import { useSession } from "@/ui/session/session-context";

/** Datos de la persona en sesión y accesos a su cuenta. */
export function AccountArea() {
  const session = useSession();
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-3">
      <div className="flex flex-col text-right max-lg:text-left">
        <span className="font-semibold text-noche">{session.fullName || session.displayName}</span>
        <span className="text-xs text-secundario">{session.roleLabel}</span>
      </div>
      <Link href="/account/password" className={buttonClass("secondary", "compact")}>
        <MenuIcon name="key" size={18} />
        <span>Cambiar contraseña</span>
      </Link>
      <form action={signOutAction}>
        <button type="submit" className={buttonClass("secondary", "compact")}>
          Cerrar sesión
        </button>
      </form>
    </div>
  );
}
