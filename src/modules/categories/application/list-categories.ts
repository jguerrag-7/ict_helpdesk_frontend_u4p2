import type { Category } from "@/modules/categories/domain/category";
import type { CategoryQuery, CategoryRepository } from "@/modules/categories/domain/category-repository";
import type { Page } from "@/modules/shared/domain/page";

/** Consulta el listado paginado de categorías. */
export class ListCategories {
  constructor(private readonly repository: CategoryRepository) {}

  /** Devuelve la página solicitada con los filtros aplicados. */
  execute(query: CategoryQuery): Promise<Page<Category>> {
    return this.repository.list(query);
  }
}
