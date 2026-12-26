import type { Category, CategoryDraft } from "@/modules/categories/domain/category";
import type { ListQuery, Page } from "@/modules/shared/domain/page";

/** Filtros del listado de categorías. */
export interface CategoryQuery extends ListQuery {
  readonly isActive?: boolean;
}

/** Puerto de acceso a las categorías. */
export interface CategoryRepository {
  list(query: CategoryQuery): Promise<Page<Category>>;
  get(id: number): Promise<Category>;
  create(draft: CategoryDraft): Promise<Category>;
  update(id: number, draft: CategoryDraft): Promise<Category>;
  remove(id: number): Promise<void>;
}
