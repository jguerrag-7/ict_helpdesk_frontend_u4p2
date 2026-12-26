import type { Priority } from "@/modules/priorities/domain/priority";
import type { PriorityQuery, PriorityRepository } from "@/modules/priorities/domain/priority-repository";
import type { Page } from "@/modules/shared/domain/page";

/** Consulta el listado paginado de prioridades. */
export class ListPriorities {
  constructor(private readonly repository: PriorityRepository) {}

  /** Devuelve la página solicitada con los filtros aplicados. */
  execute(query: PriorityQuery): Promise<Page<Priority>> {
    return this.repository.list(query);
  }
}
