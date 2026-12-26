import type { UserAccountRepository } from "@/modules/users/domain/user-account-repository";

/** Desactiva una cuenta sin borrar su historial. */
export class DeactivateUserAccount {
  constructor(private readonly repository: UserAccountRepository) {}

  /** Desactiva la cuenta indicada. */
  execute(id: number): Promise<void> {
    return this.repository.deactivate(id);
  }
}
