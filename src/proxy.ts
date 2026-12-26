import { type NextRequest, NextResponse } from "next/server";
import { createContainer } from "@/composition/container";
import { buildSessionCookies, SessionCookieNames } from "@/composition/session-cookies";
import type { SessionTokens } from "@/modules/auth/domain/session-tokens";
import { isTokenExpiring } from "@/modules/auth/infrastructure/token-expiry";
import { ServerConfig } from "@/modules/shared/infrastructure/server-config";

const PUBLIC_PATHS = new Set(["/login"]);
const OPEN_PATHS = new Set(["/session/expired"]);
const HOME_PATH = "/dashboard";

async function renewSession(refreshToken: string): Promise<SessionTokens | null> {
  const container = createContainer(ServerConfig, async () => undefined);
  return container.auth.refreshSession.execute(refreshToken);
}

function withRequestCookies(request: NextRequest, tokens: SessionTokens | null): NextResponse {
  if (tokens) {
    request.cookies.set(SessionCookieNames.access, tokens.access);
    request.cookies.set(SessionCookieNames.refresh, tokens.refresh);
  } else {
    request.cookies.delete(SessionCookieNames.access);
    request.cookies.delete(SessionCookieNames.refresh);
  }
  return NextResponse.next({ request: { headers: request.headers } });
}

function applyResponseCookies(response: NextResponse, tokens: SessionTokens | null): NextResponse {
  if (tokens) {
    buildSessionCookies(tokens, ServerConfig.secureCookies).forEach((cookie) => response.cookies.set(cookie));
  } else {
    response.cookies.delete(SessionCookieNames.access);
    response.cookies.delete(SessionCookieNames.refresh);
  }
  return response;
}

/** Renueva la sesión antes de que venza y protege las rutas que requieren iniciar sesión. */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (OPEN_PATHS.has(pathname)) {
    return NextResponse.next();
  }
  const access = request.cookies.get(SessionCookieNames.access)?.value;
  const refresh = request.cookies.get(SessionCookieNames.refresh)?.value;
  let renewed: SessionTokens | null | undefined;
  if (refresh && (!access || isTokenExpiring(access))) {
    renewed = await renewSession(refresh);
  } else if (!refresh && access) {
    renewed = null;
  }
  const authenticated = renewed === undefined ? Boolean(access && refresh) : renewed !== null;
  let response: NextResponse;
  if (!authenticated && !PUBLIC_PATHS.has(pathname)) {
    const target = new URL("/login", request.url);
    if (pathname !== "/") {
      target.searchParams.set("next", `${pathname}${search}`);
    }
    response = NextResponse.redirect(target);
  } else if (authenticated && (PUBLIC_PATHS.has(pathname) || pathname === "/")) {
    response = NextResponse.redirect(new URL(HOME_PATH, request.url));
  } else {
    response = renewed === undefined ? NextResponse.next() : withRequestCookies(request, renewed);
  }
  return renewed === undefined ? response : applyResponseCookies(response, renewed);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|static/|favicon.ico|site.webmanifest|robots.txt).*)"],
};
