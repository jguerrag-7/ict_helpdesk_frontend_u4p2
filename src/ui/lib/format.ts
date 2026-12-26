const dateTimeFormat = new Intl.DateTimeFormat("es-EC", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Guayaquil",
});

/** Muestra una fecha ISO en formato local o un texto alternativo si no existe. */
export function formatDateTime(value: string | null, fallback = "Sin registro"): string {
  if (!value) {
    return fallback;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? fallback : dateTimeFormat.format(date);
}
