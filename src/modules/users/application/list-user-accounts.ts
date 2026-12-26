import type { UserAccount } from "@/modules/users/domain/user-account";
import type { UserAccountQuery, UserAccountRepository } from "@/modules/users/domain/user-account-repository";
import type { Page } from "@/modules/shared/domain/page";

/** Consulta el listado paginado de cuentas. */
export class ListUserAccounts {
  constructor(private readonly repository: UserAccountRepository) {}

  /** Devuelve la página solicitada con los filtros aplicados. */
  execute(query: UserAccountQuery): Promise<Page<UserAccount>> {
    return this.repository.list(query);
  }
}
