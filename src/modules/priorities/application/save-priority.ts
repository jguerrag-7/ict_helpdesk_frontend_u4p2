import { type Priority, createPriorityDraft } from "@/modules/priorities/domain/priority";
import type { PriorityRepository } from "@/modules/priorities/domain/priority-repository";

/** Datos del formulario de una prioridad. */
export interface PriorityInput {
  readonly name: string;
  readonly description: string;
  readonly isActive: boolean;
}

/** Crea una prioridad nueva o actualiza una existente. */
export class SavePriority {
  constructor(private readonly repository: PriorityRepository) {}

  /** Valida los datos y los guarda; sin identificador crea la prioridad. */
  execute(id: number | null, input: PriorityInput): Promise<Priority> {
    const draft = createPriorityDraft(input.name, input.description, input.isActive);
    return id === null ? this.repository.create(draft) : this.repository.update(id, draft);
  }
}
