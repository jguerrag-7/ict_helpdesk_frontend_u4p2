/** Parámetros de búsqueda tal como los entrega Next.js. */
export type RawSearchParams = Record<string, string | string[] | undefined>;

/** Devuelve el primer valor de texto de un parámetro de búsqueda. */
export function readParam(params: RawSearchParams, key: string): string {
  const value = params[key];
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

/** Devuelve un número de página válido a partir de los parámetros de búsqueda. */
export function readPage(params: RawSearchParams): number {
  const page = Number.parseInt(readParam(params, "page"), 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

/** Convierte el texto de un identificador de ruta en número o null si no es válido. */
export function parseId(value: string): number | null {
  return /^\d+$/.test(value) ? Number(value) : null;
}

/** Construye una ruta con sus parámetros de búsqueda sin los valores vacíos. */
export function buildHref(path: string, params: Record<string, string | number | undefined>): string {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      query.set(key, String(value));
    }
  });
  const text = query.toString();
  return text ? `${path}?${text}` : path;
}

/** Valida que el destino posterior al inicio de sesión sea una ruta interna. */
export function safeNextPath(value: string): string {
  return value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\") ? value : "/dashboard";
}
