import type { Category, CategoryDraft } from "@/modules/categories/domain/category";
import type { CategoryQuery, CategoryRepository } from "@/modules/categories/domain/category-repository";
import { NotFoundError, ValidationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";
import { buildPage, type Page } from "@/modules/shared/domain/page";

const AUTHOR = "Datos ficticios";
const SEED_DATE = "2026-01-05T13:00:00.000Z";

const SEED: ReadonlyArray<readonly [name: string, description: string]> = [
  ["Telefonía", "Extensiones, llamadas y teléfonos de escritorio."],
  ["Videoconferencias", "Salas virtuales, cámaras y micrófonos."],
  ["Copias de seguridad", "Respaldo y recuperación de archivos."],
  ["Dispositivos móviles", "Celulares y tabletas de trabajo."],
];

/** Categorías guardadas en la memoria del proceso; se pierden al reiniciarlo. */
export class InMemoryCategoryStore {
  readonly categories = new Map<number, Category>();
  private lastId = 0;

  constructor() {
    SEED.forEach(([name, description]) => {
      const id = this.nextId();
      this.categories.set(id, {
        id,
        name,
        description,
        isActive: true,
        createdAt: SEED_DATE,
        updatedAt: SEED_DATE,
        createdByName: AUTHOR,
        updatedByName: AUTHOR,
      });
    });
  }

  /** Devuelve un identificador que no se ha usado antes. */
  nextId(): number {
    this.lastId += 1;
    return this.lastId;
  }
}

/** Adaptador en memoria del puerto de categorías. */
export class InMemoryCategoryRepository implements CategoryRepository {
  constructor(private readonly store: InMemoryCategoryStore) {}

  async list(query: CategoryQuery): Promise<Page<Category>> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const matches = [...this.store.categories.values()]
      .filter((category) => query.isActive === undefined || category.isActive === query.isActive)
      .filter((category) => this.matchesSearch(category, query.search))
      .sort(this.comparator(query.ordering));
    const result = buildPage(matches.slice((page - 1) * pageSize, page * pageSize), matches.length, page, pageSize);
    if (page > result.totalPages) {
      throw new NotFoundError(SharedMessages.notFound);
    }
    return result;
  }

  async get(id: number): Promise<Category> {
    const category = this.store.categories.get(id);
    if (!category) {
      throw new NotFoundError(SharedMessages.notFound);
    }
    return category;
  }

  async create(draft: CategoryDraft): Promise<Category> {
    this.ensureUniqueName(draft.name);
    const now = new Date().toISOString();
    const category: Category = {
      ...draft,
      id: this.store.nextId(),
      createdAt: now,
      updatedAt: now,
      createdByName: AUTHOR,
      updatedByName: AUTHOR,
    };
    this.store.categories.set(category.id, category);
    return category;
  }

  async update(id: number, draft: CategoryDraft): Promise<Category> {
    const current = await this.get(id);
    this.ensureUniqueName(draft.name, id);
    const category: Category = {
      ...current,
      ...draft,
      updatedAt: new Date().toISOString(),
      updatedByName: AUTHOR,
    };
    this.store.categories.set(id, category);
    return category;
  }

  async remove(id: number): Promise<void> {
    await this.get(id);
    this.store.categories.delete(id);
  }

  private matchesSearch(category: Category, search = ""): boolean {
    const text = `${category.name}\n${category.description}`.toLowerCase();
    return search
      .toLowerCase()
      .split(/\s+/)
      .every((term) => text.includes(term));
  }

  private comparator(ordering = "name"): (a: Category, b: Category) => number {
    const direction = ordering.startsWith("-") ? -1 : 1;
    const field = ordering.replace(/^-/, "");
    return (a, b) => {
      if (field === "created_at") {
        return direction * a.createdAt.localeCompare(b.createdAt);
      }
      if (field === "updated_at") {
        return direction * a.updatedAt.localeCompare(b.updatedAt);
      }
      return direction * a.name.localeCompare(b.name, "es");
    };
  }

  private ensureUniqueName(name: string, ownId?: number): void {
    const normalized = name.toLowerCase();
    const repeated = [...this.store.categories.values()].some(
      (category) => category.id !== ownId && category.name.toLowerCase() === normalized,
    );
    if (repeated) {
      throw new ValidationError(SharedMessages.invalidData, { name: ["Ya existe una categoría con ese nombre."] });
    }
  }
}
