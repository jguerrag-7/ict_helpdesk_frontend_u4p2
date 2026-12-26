/** Adaptadores disponibles para el puerto de categorías. */
export type CategoriesAdapter = "http" | "memory";

function readCategoriesAdapter(): CategoriesAdapter {
  const value = process.env.CATEGORIES_ADAPTER || "http";
  if (value !== "http" && value !== "memory") {
    throw new Error(`CATEGORIES_ADAPTER debe ser "http" o "memory", pero vale "${value}".`);
  }
  return value;
}

/** Configuración del servidor de la aplicación leída desde las variables de entorno. */
export const ServerConfig = {
  apiBaseUrl: (process.env.API_BASE_URL ?? "http://localhost:8000").replace(/\/+$/, ""),
  secureCookies: process.env.SESSION_COOKIE_SECURE === "true",
  requestTimeoutMs: Number(process.env.API_TIMEOUT_MS ?? 10000),
  categoriesAdapter: readCategoriesAdapter(),
} as const;
