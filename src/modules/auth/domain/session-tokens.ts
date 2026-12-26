/** Par de tokens que mantiene abierta la sesión. */
export interface SessionTokens {
  readonly access: string;
  readonly refresh: string;
}
