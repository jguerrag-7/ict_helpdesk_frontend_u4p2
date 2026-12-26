import type { UserAccount } from "@/modules/users/domain/user-account";
import type { UserAccountRepository } from "@/modules/users/domain/user-account-repository";

/** Consulta una cuenta por su identificador. */
export class GetUserAccount {
  constructor(private readonly repository: UserAccountRepository) {}

  /** Devuelve la cuenta solicitada. */
  execute(id: number): Promise<UserAccount> {
    return this.repository.get(id);
  }
}
