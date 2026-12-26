import type { PriorityRepository } from "@/modules/priorities/domain/priority-repository";

/** Elimina una prioridad. */
export class DeletePriority {
  constructor(private readonly repository: PriorityRepository) {}

  /** Elimina de forma definitiva la prioridad indicada. */
  execute(id: number): Promise<void> {
    return this.repository.remove(id);
  }
}
