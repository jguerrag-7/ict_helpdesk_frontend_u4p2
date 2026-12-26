import { type Category, createCategoryDraft } from "@/modules/categories/domain/category";
import type { CategoryRepository } from "@/modules/categories/domain/category-repository";

/** Datos del formulario de una categoría. */
export interface CategoryInput {
  readonly name: string;
  readonly description: string;
  readonly isActive: boolean;
}

/** Crea una categoría nueva o actualiza una existente. */
export class SaveCategory {
  constructor(private readonly repository: CategoryRepository) {}

  /** Valida los datos y los guarda; sin identificador crea la categoría. */
  execute(id: number | null, input: CategoryInput): Promise<Category> {
    const draft = createCategoryDraft(input.name, input.description, input.isActive);
    return id === null ? this.repository.create(draft) : this.repository.update(id, draft);
  }
}
