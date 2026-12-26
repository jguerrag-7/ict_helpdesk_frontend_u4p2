/** Página de resultados de un listado. */
export interface Page<T> {
  readonly items: T[];
  readonly total: number;
  readonly page: number;
  readonly pageSize: number;
  readonly totalPages: number;
}

/** Parámetros comunes para consultar un listado paginado. */
export interface ListQuery {
  readonly search?: string;
  readonly page?: number;
  readonly pageSize?: number;
  readonly ordering?: string;
}

/** Construye una página de resultados a partir del total y el tamaño de página. */
export function buildPage<T>(items: T[], total: number, page: number, pageSize: number): Page<T> {
  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}
