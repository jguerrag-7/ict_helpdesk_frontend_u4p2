import { NextResponse } from "next/server";
import { SessionCookieNames } from "@/composition/session-cookies";

/**
 * Cierra la sesión local cuando el servidor la rechaza y vuelve a la pantalla de inicio de sesión.
 * La ruta es relativa porque la dirección interna del servidor puede no ser la que usa el navegador.
 */
export function GET() {
  const response = new NextResponse(null, {
    status: 307,
    headers: { Location: "/login?notice=session-expired" },
  });
  response.cookies.delete(SessionCookieNames.access);
  response.cookies.delete(SessionCookieNames.refresh);
  return response;
}
