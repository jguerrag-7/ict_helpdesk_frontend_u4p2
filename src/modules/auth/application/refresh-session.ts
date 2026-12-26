import type { AuthRepository } from "@/modules/auth/domain/auth-repository";
import type { SessionTokens } from "@/modules/auth/domain/session-tokens";

interface PendingRefresh {
  readonly promise: Promise<SessionTokens | null>;
  readonly expiresAt: number;
}

/** Renueva la sesión una sola vez por token aunque lleguen varias peticiones a la vez. */
export class RefreshSession {
  private static readonly pending = new Map<string, PendingRefresh>();
  private static readonly reuseWindowMs = 30000;

  constructor(private readonly repository: AuthRepository) {}

  /** Devuelve los nuevos tokens o null si la sesión ya no puede renovarse. */
  execute(refreshToken: string): Promise<SessionTokens | null> {
    const now = Date.now();
    RefreshSession.prune(now);
    const existing = RefreshSession.pending.get(refreshToken);
    if (existing) {
      return existing.promise;
    }
    const promise = this.repository.refresh(refreshToken).catch(() => null);
    RefreshSession.pending.set(refreshToken, { promise, expiresAt: now + RefreshSession.reuseWindowMs });
    return promise;
  }

  private static prune(now: number): void {
    RefreshSession.pending.forEach((entry, key) => {
      if (entry.expiresAt <= now) {
        RefreshSession.pending.delete(key);
      }
    });
  }
}
