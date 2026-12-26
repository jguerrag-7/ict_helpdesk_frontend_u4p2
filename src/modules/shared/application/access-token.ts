/** Entrega el token de acceso vigente de la sesión. */
export type AccessTokenProvider = () => Promise<string | undefined>;
