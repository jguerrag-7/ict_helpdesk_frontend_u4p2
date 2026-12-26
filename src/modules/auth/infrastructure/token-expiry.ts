/** Lee la fecha de vencimiento de un token JWT sin verificar su firma. */
export function readTokenExpiry(token: string): number | null {
  const segment = token.split(".")[1];
  if (!segment) {
    return null;
  }
  try {
    const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=")));
    return typeof payload.exp === "number" ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

/** Indica si el token vence dentro del margen indicado. */
export function isTokenExpiring(token: string, marginMs = 30000): boolean {
  const expiry = readTokenExpiry(token);
  return expiry === null || expiry - Date.now() <= marginMs;
}
