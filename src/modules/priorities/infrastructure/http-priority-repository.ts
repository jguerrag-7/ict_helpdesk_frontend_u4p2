import type { Priority, PriorityDraft } from "@/modules/priorities/domain/priority";
import type { PriorityQuery, PriorityRepository } from "@/modules/priorities/domain/priority-repository";
import type { AccessTokenProvider } from "@/modules/shared/application/access-token";
import type { Page } from "@/modules/shared/domain/page";
import { type BackendPage, toPage } from "@/modules/shared/infrastructure/backend-pagination";
import type { HttpClient } from "@/modules/shared/infrastructure/http-client";

interface PriorityDto {
  id: number;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  created_by_name: string | null;
  updated_by_name: string | null;
}

/** Adaptador HTTP del puerto de prioridades. */
export class HttpPriorityRepository implements PriorityRepository {
  private static readonly path = "/api/priorities/";

  constructor(
    private readonly http: HttpClient,
    private readonly accessToken: AccessTokenProvider,
  ) {}

  async list(query: PriorityQuery): Promise<Page<Priority>> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const data = await this.http.request<BackendPage<PriorityDto>>({
      path: HttpPriorityRepository.path,
      accessToken: await this.accessToken(),
      query: {
        search: query.search,
        ordering: query.ordering,
        is_active: query.isActive,
        page,
        page_size: pageSize,
      },
    });
    return toPage(data, page, pageSize, (dto) => this.toPriority(dto));
  }

  async get(id: number): Promise<Priority> {
    const dto = await this.http.request<PriorityDto>({
      path: `${HttpPriorityRepository.path}${id}/`,
      accessToken: await this.accessToken(),
    });
    return this.toPriority(dto);
  }

  async create(draft: PriorityDraft): Promise<Priority> {
    const dto = await this.http.request<PriorityDto>({
      method: "POST",
      path: HttpPriorityRepository.path,
      body: this.toBody(draft),
      accessToken: await this.accessToken(),
    });
    return this.toPriority(dto);
  }

  async update(id: number, draft: PriorityDraft): Promise<Priority> {
    const dto = await this.http.request<PriorityDto>({
      method: "PUT",
      path: `${HttpPriorityRepository.path}${id}/`,
      body: this.toBody(draft),
      accessToken: await this.accessToken(),
    });
    return this.toPriority(dto);
  }

  async remove(id: number): Promise<void> {
    await this.http.request<null>({
      method: "DELETE",
      path: `${HttpPriorityRepository.path}${id}/`,
      accessToken: await this.accessToken(),
    });
  }

  private toBody(draft: PriorityDraft) {
    return { name: draft.name, description: draft.description, is_active: draft.isActive };
  }

  private toPriority(dto: PriorityDto): Priority {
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
