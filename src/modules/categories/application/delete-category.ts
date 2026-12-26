import type { CategoryRepository } from "@/modules/categories/domain/category-repository";

/** Elimina una categoría. */
export class DeleteCategory {
  constructor(private readonly repository: CategoryRepository) {}

  /** Elimina de forma definitiva la categoría indicada. */
  execute(id: number): Promise<void> {
    return this.repository.remove(id);
  }
}
