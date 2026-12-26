import type { Category } from "@/modules/categories/domain/category";
import type { CategoryRepository } from "@/modules/categories/domain/category-repository";

/** Consulta una categoría por su identificador. */
export class GetCategory {
  constructor(private readonly repository: CategoryRepository) {}

  /** Devuelve la categoría solicitada. */
  execute(id: number): Promise<Category> {
    return this.repository.get(id);
  }
}
