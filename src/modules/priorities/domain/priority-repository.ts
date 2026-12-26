import type { Priority, PriorityDraft } from "@/modules/priorities/domain/priority";
import type { ListQuery, Page } from "@/modules/shared/domain/page";

/** Filtros del listado de prioridades. */
export interface PriorityQuery extends ListQuery {
  readonly isActive?: boolean;
}

/** Puerto de acceso a las prioridades. */
export interface PriorityRepository {
  list(query: PriorityQuery): Promise<Page<Priority>>;
  get(id: number): Promise<Priority>;
  create(draft: PriorityDraft): Promise<Priority>;
  update(id: number, draft: PriorityDraft): Promise<Priority>;
  remove(id: number): Promise<void>;
}
