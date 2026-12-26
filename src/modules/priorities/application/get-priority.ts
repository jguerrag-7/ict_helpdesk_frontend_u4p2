import type { Priority } from "@/modules/priorities/domain/priority";
import type { PriorityRepository } from "@/modules/priorities/domain/priority-repository";

/** Consulta una prioridad por su identificador. */
export class GetPriority {
  constructor(private readonly repository: PriorityRepository) {}

  /** Devuelve la prioridad solicitada. */
  execute(id: number): Promise<Priority> {
    return this.repository.get(id);
  }
}
