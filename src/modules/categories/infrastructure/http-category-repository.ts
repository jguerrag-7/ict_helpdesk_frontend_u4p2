import type { Category, CategoryDraft } from "@/modules/categories/domain/category";
import type { CategoryQuery, CategoryRepository } from "@/modules/categories/domain/category-repository";
import type { AccessTokenProvider } from "@/modules/shared/application/access-token";
import type { Page } from "@/modules/shared/domain/page";
import { type BackendPage, toPage } from "@/modules/shared/infrastructure/backend-pagination";
import type { HttpClient } from "@/modules/shared/infrastructure/http-client";

interface CategoryDto {
  id: number;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  created_by_name: string | null;
  updated_by_name: string | null;
}

/** Adaptador HTTP del puerto de categorías. */
export class HttpCategoryRepository implements CategoryRepository {
  private static readonly path = "/api/categories/";

  constructor(
    private readonly http: HttpClient,
    private readonly accessToken: AccessTokenProvider,
  ) {}

  async list(query: CategoryQuery): Promise<Page<Category>> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const data = await this.http.request<BackendPage<CategoryDto>>({
      path: HttpCategoryRepository.path,
      accessToken: await this.accessToken(),
      query: {
        search: query.search,
        ordering: query.ordering,
        is_active: query.isActive,
        page,
        page_size: pageSize,
      },
    });
    return toPage(data, page, pageSize, (dto) => this.toCategory(dto));
  }

  async get(id: number): Promise<Category> {
    const dto = await this.http.request<CategoryDto>({
      path: `${HttpCategoryRepository.path}${id}/`,
      accessToken: await this.accessToken(),
    });
    return this.toCategory(dto);
  }

  async create(draft: CategoryDraft): Promise<Category> {
    const dto = await this.http.request<CategoryDto>({
      method: "POST",
      path: HttpCategoryRepository.path,
      body: this.toBody(draft),
      accessToken: await this.accessToken(),
    });
    return this.toCategory(dto);
  }

  async update(id: number, draft: CategoryDraft): Promise<Category> {
    const dto = await this.http.request<CategoryDto>({
      method: "PUT",
      path: `${HttpCategoryRepository.path}${id}/`,
      body: this.toBody(draft),
      accessToken: await this.accessToken(),
    });
    return this.toCategory(dto);
  }

  async remove(id: number): Promise<void> {
    await this.http.request<null>({
      method: "DELETE",
      path: `${HttpCategoryRepository.path}${id}/`,
      accessToken: await this.accessToken(),
    });
  }

  private toBody(draft: CategoryDraft) {
    return { name: draft.name, description: draft.description, is_active: draft.isActive };
  }

  private toCategory(dto: CategoryDto): Category {
    return {
      id: dto.id,
      name: dto.name,
      description: dto.description,
      isActive: dto.is_active,
      createdAt: dto.created_at,
      updatedAt: dto.updated_at,
      createdByName: dto.created_by_name,
      updatedByName: dto.updated_by_name,
    };
  }
}
