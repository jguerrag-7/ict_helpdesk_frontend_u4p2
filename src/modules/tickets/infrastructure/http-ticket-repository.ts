import type { AccessTokenProvider } from "@/modules/shared/application/access-token";
import type { ListQuery, Page } from "@/modules/shared/domain/page";
import { type BackendPage, toPage } from "@/modules/shared/infrastructure/backend-pagination";
import type { HttpClient } from "@/modules/shared/infrastructure/http-client";
import type { NamedReference, Ticket, TicketComment, TicketDraft, TicketStatus } from "@/modules/tickets/domain/ticket";
import type { TicketQuery, TicketRepository } from "@/modules/tickets/domain/ticket-repository";

interface TicketDto {
  id: number;
  title: string;
  description: string;
  category: NamedReference;
  priority: NamedReference;
  status: TicketStatus;
  next_status: TicketStatus | null;
  requester: NamedReference;
  assigned_to: NamedReference | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
  closed_at: string | null;
}

interface CommentDto {
  id: number;
  author: NamedReference;
  body: string;
  created_at: string;
}

/** Adaptador HTTP del puerto de tickets. */
export class HttpTicketRepository implements TicketRepository {
  private static readonly path = "/api/tickets/";

  constructor(
    private readonly http: HttpClient,
    private readonly accessToken: AccessTokenProvider,
  ) {}

  async list(query: TicketQuery): Promise<Page<Ticket>> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const data = await this.http.request<BackendPage<TicketDto>>({
      path: HttpTicketRepository.path,
      accessToken: await this.accessToken(),
      query: {
        search: query.search,
        ordering: query.ordering,
        status: query.status,
        priority: query.priorityId,
        assigned_to: query.unassigned ? "none" : undefined,
        page,
        page_size: pageSize,
      },
    });
    return toPage(data, page, pageSize, (dto) => this.toTicket(dto));
  }

  async get(id: number): Promise<Ticket> {
    const dto = await this.http.request<TicketDto>({
      path: this.detailPath(id),
      accessToken: await this.accessToken(),
    });
    return this.toTicket(dto);
  }

  async create(draft: TicketDraft): Promise<Ticket> {
    const dto = await this.http.request<TicketDto>({
      method: "POST",
      path: HttpTicketRepository.path,
      body: {
        title: draft.title,
        description: draft.description,
        category: draft.categoryId,
        priority: draft.priorityId,
      },
      accessToken: await this.accessToken(),
    });
    return this.toTicket(dto);
  }

  assign(id: number, technicianId: number): Promise<Ticket> {
    return this.patch(id, { assigned_to: technicianId });
  }

  changeStatus(id: number, status: TicketStatus): Promise<Ticket> {
    return this.patch(id, { status });
  }

  async listComments(id: number, query: ListQuery): Promise<Page<TicketComment>> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const data = await this.http.request<BackendPage<CommentDto>>({
      path: `${this.detailPath(id)}comments/`,
      accessToken: await this.accessToken(),
      query: { page, page_size: pageSize },
    });
    return toPage(data, page, pageSize, (dto) => this.toComment(dto));
  }

  async addComment(id: number, body: string): Promise<TicketComment> {
    const dto = await this.http.request<CommentDto>({
      method: "POST",
      path: `${this.detailPath(id)}comments/`,
      body: { body },
      accessToken: await this.accessToken(),
    });
    return this.toComment(dto);
  }

  private detailPath(id: number): string {
    return `${HttpTicketRepository.path}${id}/`;
  }

  private async patch(id: number, body: Record<string, unknown>): Promise<Ticket> {
    const dto = await this.http.request<TicketDto>({
      method: "PATCH",
      path: this.detailPath(id),
      body,
      accessToken: await this.accessToken(),
    });
    return this.toTicket(dto);
  }

  private toTicket(dto: TicketDto): Ticket {
    return {
      id: dto.id,
      title: dto.title,
      description: dto.description,
      category: dto.category,
      priority: dto.priority,
      status: dto.status,
      nextStatus: dto.next_status,
      requester: dto.requester,
      assignedTo: dto.assigned_to,
      createdAt: dto.created_at,
      updatedAt: dto.updated_at,
      resolvedAt: dto.resolved_at,
      closedAt: dto.closed_at,
    };
  }

  private toComment(dto: CommentDto): TicketComment {
    return { id: dto.id, author: dto.author, body: dto.body, createdAt: dto.created_at };
  }
}
