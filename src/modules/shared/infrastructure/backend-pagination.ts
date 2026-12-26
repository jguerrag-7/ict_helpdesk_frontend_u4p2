import { buildPage, type Page } from "@/modules/shared/domain/page";

/** Respuesta paginada tal como la entrega la API. */
export interface BackendPage<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/** Convierte una respuesta paginada de la API en una página del dominio. */
export function toPage<TSource, TTarget>(
  source: BackendPage<TSource>,
  page: number,
  pageSize: number,
  map: (item: TSource) => TTarget,
): Page<TTarget> {
  return buildPage(source.results.map(map), source.count, page, pageSize);
}
