import { isRole, NO_ROLE_LABEL } from "@/modules/auth/domain/role";
import type { NewUserAccountDraft, UserAccount, UserAccountDraft } from "@/modules/users/domain/user-account";
import type { UserAccountQuery, UserAccountRepository } from "@/modules/users/domain/user-account-repository";
import type { AccessTokenProvider } from "@/modules/shared/application/access-token";
import type { Page } from "@/modules/shared/domain/page";
import { type BackendPage, toPage } from "@/modules/shared/infrastructure/backend-pagination";
import type { HttpClient } from "@/modules/shared/infrastructure/http-client";

interface UserDto {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  full_name: string;
  role: string | null;
  role_label: string;
  is_active: boolean;
  date_joined: string;
  last_login: string | null;
}

/** Adaptador HTTP del puerto de cuentas. */
export class HttpUserAccountRepository implements UserAccountRepository {
  private static readonly path = "/api/users/";

  constructor(
    private readonly http: HttpClient,
    private readonly accessToken: AccessTokenProvider,
  ) {}

  async list(query: UserAccountQuery): Promise<Page<UserAccount>> {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const data = await this.http.request<BackendPage<UserDto>>({
      path: HttpUserAccountRepository.path,
      accessToken: await this.accessToken(),
      query: { search: query.search, ordering: query.ordering, role: query.role, page, page_size: pageSize },
    });
    return toPage(data, page, pageSize, (dto) => this.toAccount(dto));
  }

  async get(id: number): Promise<UserAccount> {
    const dto = await this.http.request<UserDto>({
      path: `${HttpUserAccountRepository.path}${id}/`,
      accessToken: await this.accessToken(),
    });
    return this.toAccount(dto);
  }

  async create(draft: NewUserAccountDraft): Promise<UserAccount> {
    const dto = await this.http.request<UserDto>({
      method: "POST",
      path: HttpUserAccountRepository.path,
      body: { ...this.toBody(draft), password: draft.password },
      accessToken: await this.accessToken(),
    });
    return this.toAccount(dto);
  }

  async update(id: number, draft: UserAccountDraft): Promise<UserAccount> {
    const dto = await this.http.request<UserDto>({
      method: "PUT",
      path: `${HttpUserAccountRepository.path}${id}/`,
      body: this.toBody(draft),
      accessToken: await this.accessToken(),
    });
    return this.toAccount(dto);
  }

  async deactivate(id: number): Promise<void> {
    await this.http.request<null>({
      method: "DELETE",
      path: `${HttpUserAccountRepository.path}${id}/`,
      accessToken: await this.accessToken(),
    });
  }

  private toBody(draft: UserAccountDraft) {
    return {
      email: draft.email,
      username: draft.username,
      first_name: draft.firstName,
      last_name: draft.lastName,
      role: draft.role,
      is_active: draft.isActive,
    };
  }

  private toAccount(dto: UserDto): UserAccount {
    return {
      id: dto.id,
      email: dto.email,
      username: dto.username,
      firstName: dto.first_name,
      lastName: dto.last_name,
      fullName: dto.full_name,
      role: isRole(dto.role) ? dto.role : null,
      roleLabel: dto.role_label || NO_ROLE_LABEL,
      isActive: dto.is_active,
      dateJoined: dto.date_joined,
      lastLogin: dto.last_login,
    };
  }
}
