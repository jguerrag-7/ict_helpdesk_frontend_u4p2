/** Error base de la aplicación con un mensaje apto para la persona usuaria. */
export abstract class DomainError extends Error {
  abstract readonly kind: string;
}

/** Errores de validación agrupados por campo. */
export type FieldErrors = Record<string, string[]>;

/** Los datos enviados no superaron las validaciones del servidor. */
export class ValidationError extends DomainError {
  readonly kind = "validation";

  constructor(
    message: string,
    readonly fieldErrors: FieldErrors = {},
  ) {
    super(message);
  }
}

/** La sesión no existe, venció o fue revocada. */
export class AuthenticationError extends DomainError {
  readonly kind = "authentication";
}

/** La persona no tiene permiso para la acción solicitada. */
export class ForbiddenError extends DomainError {
  readonly kind = "forbidden";
}

/** El recurso solicitado no existe o no está disponible. */
export class NotFoundError extends DomainError {
  readonly kind = "not-found";
}

/** Se superó el límite de intentos permitidos. */
export class RateLimitError extends DomainError {
  readonly kind = "rate-limit";
}

/** El servidor no respondió o falló de forma inesperada. */
export class UnavailableError extends DomainError {
  readonly kind = "unavailable";
}
