import type { UserAccount } from "@/modules/users/domain/user-account";
import { createUserAccountDraft, type UserAccountInput } from "@/modules/users/domain/user-account-policy";
import type { UserAccountRepository } from "@/modules/users/domain/user-account-repository";

/** Crea una cuenta nueva o actualiza una existente. */
export class SaveUserAccount {
  constructor(private readonly repository: UserAccountRepository) {}

  /** Valida los datos y los guarda; sin identificador crea la cuenta. */
  execute(id: number | null, input: UserAccountInput): Promise<UserAccount> {
    if (id === null) {
      return this.repository.create(createUserAccountDraft(input, true));
    }
    return this.repository.update(id, createUserAccountDraft(input, false));
  }
}
