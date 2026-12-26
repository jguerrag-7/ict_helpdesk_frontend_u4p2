import Link from "next/link";
import { type ReactNode, Suspense } from "react";
import { toSession } from "@/modules/auth/domain/session";
import { AccountArea } from "@/ui/components/account-area";
import { BrandLogo } from "@/ui/components/brand-logo";
import { LoadingBlock } from "@/ui/components/loading-block";
import { SideNav } from "@/ui/components/side-nav";
import { runQuery } from "@/ui/lib/error-routing";
import { getCurrentProfile } from "@/ui/session/server-session";
import { SessionProvider } from "@/ui/session/session-context";

interface WorkspaceFrameProps {
  readonly account: ReactNode;
  readonly navigation: ReactNode;
  readonly children: ReactNode;
}

function WorkspaceFrame({ account, navigation, children }: WorkspaceFrameProps) {
  return (
    <div className="grid min-h-screen grid-cols-[248px_minmax(0,1fr)] grid-rows-[auto_1fr] max-lg:grid-cols-1 max-lg:grid-rows-[auto_auto_1fr]">
      <header className="col-span-full flex flex-wrap items-center justify-between gap-4 border-b border-borde bg-superficie px-6 py-3 max-sm:px-4">
        <Link href="/dashboard" className="inline-flex rounded-boton py-1.5" aria-label="Ir al inicio">
          <BrandLogo width={200} priority />
        </Link>
        {account}
      </header>
      <nav className="bg-marino px-4 py-6 max-lg:overflow-x-auto max-lg:px-3 max-lg:py-2" aria-label="Menú principal">
        {navigation}
      </nav>
      <main id="main-content" className="mx-auto w-full max-w-400 p-8 max-lg:px-4 max-lg:py-6">
        {children}
      </main>
    </div>
  );
}

async function SessionWorkspace({ children }: { children: ReactNode }) {
  const profile = await runQuery(getCurrentProfile);
  return (
    <SessionProvider session={toSession(profile)}>
      <WorkspaceFrame account={<AccountArea />} navigation={<SideNav />}>
        {children}
      </WorkspaceFrame>
    </SessionProvider>
  );
}

/** Estructura de las páginas que requieren una sesión iniciada. */
export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  const loadingFrame = (
    <WorkspaceFrame account={<div className="min-h-11" aria-hidden="true" />} navigation={null}>
      <LoadingBlock />
    </WorkspaceFrame>
  );
  return (
    <Suspense fallback={loadingFrame}>
      <SessionWorkspace>{children}</SessionWorkspace>
    </Suspense>
  );
}
