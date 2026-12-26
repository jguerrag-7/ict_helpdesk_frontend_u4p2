import type { Metadata } from "next";
import { Suspense } from "react";
import { Brand } from "@/modules/brand/domain/brand";
import { BrandLogo } from "@/ui/components/brand-logo";
import { HeroSquares } from "@/ui/components/hero-squares";
import { LoadingBlock } from "@/ui/components/loading-block";
import { LoginForm } from "@/ui/components/login-form";
import { Notice } from "@/ui/components/notice";
import { ClassNames } from "@/ui/lib/class-names";
import { type RawSearchParams, readParam, safeNextPath } from "@/ui/lib/search-params";

export const metadata: Metadata = { title: "Iniciar sesión" };

const NOTICES: Record<string, { tone: "success" | "info"; text: string }> = {
  "signed-out": { tone: "success", text: "Cerraste sesión correctamente." },
  "password-updated": { tone: "success", text: "Actualizamos tu contraseña. Inicia sesión con la nueva contraseña." },
  "session-expired": { tone: "info", text: "Tu sesión terminó. Inicia sesión de nuevo para continuar." },
};

async function LoginContent({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const notice = NOTICES[readParam(params, "notice")];
  return (
    <>
      {notice ? <Notice tone={notice.tone}>{notice.text}</Notice> : null}
      <LoginForm nextPath={safeNextPath(readParam(params, "next"))} />
    </>
  );
}

/** Pantalla para iniciar sesión en la Mesa de Ayuda. */
export default function LoginPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <div className="grid min-h-screen grid-cols-2 bg-superficie max-lg:grid-cols-1">
      <main id="main-content" className="mx-auto flex w-full max-w-130 flex-col justify-center gap-7 px-8 py-12">
        <BrandLogo width={260} priority />
        <div className="flex flex-col gap-2">
          <h1 className={ClassNames.titleSection}>Iniciar sesión</h1>
          <p className={ClassNames.lead}>Usa el correo electrónico y la contraseña de tu cuenta de {Brand.name}.</p>
        </div>
        <Suspense fallback={<LoadingBlock label="Preparando el formulario…" />}>
          <LoginContent searchParams={searchParams} />
        </Suspense>
        <p className="text-secundario">¿No tienes cuenta o olvidaste tu contraseña? Pídela a un supervisor de la Mesa de Ayuda.</p>
      </main>
      <aside className="relative flex flex-col justify-center overflow-hidden bg-linear-170/srgb from-marino to-noche to-70% p-16 text-white max-lg:hidden" aria-hidden="true">
        <HeroSquares className="absolute top-14 right-14" />
        <div className="relative z-1 mb-30 max-w-105">
          <p className="text-5xl font-bold tracking-tight">Estamos para ayudarte</p>
          <p className="mt-3 text-lg text-celeste">Gestión de soporte y solicitudes de TI en un solo lugar.</p>
        </div>
        <svg className="absolute bottom-0 left-0 h-[34%] w-full" viewBox="0 0 600 220" preserveAspectRatio="none">
          <path d="M0 90 C 150 10, 300 170, 600 60 L600 220 L0 220 Z" fill="#3258A6" />
          <path d="M0 140 C 180 70, 360 200, 600 110 L600 220 L0 220 Z" fill="#79AEF2" />
          <path d="M0 180 C 200 130, 400 220, 600 160 L600 220 L0 220 Z" fill="#91C5F2" />
        </svg>
      </aside>
    </div>
  );
}
