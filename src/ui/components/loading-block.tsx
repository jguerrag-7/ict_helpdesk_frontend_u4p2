/** Marcador que se muestra mientras llegan los datos. */
export function LoadingBlock({ label = "Cargando información…" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 p-6 text-secundario" role="status" aria-live="polite">
      <span className="size-3 animate-pulso rounded-sm bg-azul-ti" aria-hidden="true" />
      {label}
    </div>
  );
}
