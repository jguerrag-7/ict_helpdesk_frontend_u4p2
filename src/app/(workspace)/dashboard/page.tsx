import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { HeroSquares } from "@/ui/components/hero-squares";
import { LoadingBlock } from "@/ui/components/loading-block";
import { MenuIcon } from "@/ui/components/menu-icon";
import { ClassNames } from "@/ui/lib/class-names";
import { Notice } from "@/ui/components/notice";
import { runQuery } from "@/ui/lib/error-routing";
import { getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Inicio" };

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-secundario">{label}</dt>
      <dd className="font-medium wrap-anywhere text-noche">{value}</dd>
    </div>
  );
}

async function DashboardContent() {
  const profile = await runQuery(getCurrentProfile);
  const shortcuts = profile.menu.filter((entry) => entry.key !== "dashboard");
  return (
    <>
      <section className="relative flex justify-between gap-6 overflow-hidden rounded-bloque bg-linear-160/srgb from-marino to-noche px-8 pt-8 pb-18 text-white max-sm:px-5 max-sm:pt-6 max-sm:pb-16">
        <div className="relative z-1">
          <p className="text-xs font-semibold tracking-[0.08em] text-celeste uppercase">{profile.roleLabel}</p>
          <h1 className="mt-1 mb-2 text-3xl font-bold tracking-tight max-sm:text-2xl">Hola, {profile.displayName}</h1>
          <p>Este es el resumen de tu cuenta en la Mesa de Ayuda. Elige a dónde quieres ir.</p>
        </div>
        <HeroSquares className="relative z-1 max-sm:hidden" />
        <svg className="absolute bottom-0 left-0 h-14 w-full" viewBox="0 0 1000 56" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 24 C 250 0, 500 48, 1000 14 L1000 56 L0 56 Z" fill="#3258A6" />
          <path d="M0 40 C 300 18, 600 60, 1000 30 L1000 56 L0 56 Z" fill="#79AEF2" />
        </svg>
      </section>
      {profile.role === null ? (
        <Notice tone="info">
          Tu cuenta todavía no tiene un rol, por eso no ves los módulos. Pide a un supervisor que te asigne uno.
        </Notice>
      ) : null}
      <section aria-labelledby="shortcuts-title" className="flex flex-col gap-4">
        <h2 id="shortcuts-title" className={ClassNames.titleCard}>
          Accesos rápidos
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
          {shortcuts.map((entry) => (
            <li key={`${entry.key}-${entry.path}`}>
              <Link href={entry.path} className={ClassNames.cardLink}>
                <span className={ClassNames.cardIcon}>
                  <MenuIcon name={entry.icon} size={24} />
                </span>
                <span className={ClassNames.titleCard}>{entry.label}</span>
                <span className="text-secundario">{entry.description}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/account/password" className={ClassNames.cardLink}>
              <span className={ClassNames.cardIcon}>
                <MenuIcon name="key" size={24} />
              </span>
              <span className={ClassNames.titleCard}>Cambiar contraseña</span>
              <span className="text-secundario">Actualiza la contraseña con la que inicias sesión.</span>
            </Link>
          </li>
        </ul>
      </section>
      <section aria-labelledby="account-title" className={ClassNames.card}>
        <h2 id="account-title" className={ClassNames.titleCard}>
          Tu cuenta
        </h2>
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          <Detail label="Correo electrónico" value={profile.email} />
          <Detail label="Nombre de usuario" value={profile.username} />
          <Detail label="Rol" value={profile.roleLabel} />
        </dl>
      </section>
    </>
  );
}

/** Página de inicio con el resumen de la cuenta y los accesos rápidos. */
export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <Suspense fallback={<LoadingBlock />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
