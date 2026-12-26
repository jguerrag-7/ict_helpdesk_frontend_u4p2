/** Cuadros decorativos de la marca. La posición se indica desde cada pantalla. */
export function HeroSquares({ className }: { className: string }) {
  return (
    <div className={`size-18 shrink-0 ${className}`} aria-hidden="true">
      <span className="absolute top-0 right-0 size-8 rounded-lg bg-celeste" />
      <span className="absolute top-8 right-10 size-8 rounded-lg bg-azul-ti" />
    </div>
  );
}
