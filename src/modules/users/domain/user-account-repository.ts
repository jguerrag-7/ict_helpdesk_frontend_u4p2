import type { Role } from "@/modules/auth/domain/role";
import type { NewUserAccountDraft, UserAccount, UserAccountDraft } from "@/modules/users/domain/user-account";
import type { ListQuery, Page } from "@/modules/shared/domain/page";

/** Filtros del listado de cuentas. */
export interface UserAccountQuery extends ListQuery {
  readonly role?: Role;
}

/** Puerto de acceso a las cuentas de la Mesa de Ayuda. */
export interface UserAccountRepository {
  list(query: UserAccountQuery): Promise<Page<UserAccount>>;
  get(id: number): Promise<UserAccount>;
  create(draft: NewUserAccountDraft): Promise<UserAccount>;
  update(id: number, draft: UserAccountDraft): Promise<UserAccount>;
  deactivate(id: number): Promise<void>;
}
