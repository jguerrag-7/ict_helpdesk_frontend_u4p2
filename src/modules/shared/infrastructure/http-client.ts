import {
  AuthenticationError,
  type FieldErrors,
  ForbiddenError,
  NotFoundError,
  RateLimitError,
  UnavailableError,
  ValidationError,
} from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";

type QueryValue = string | number | boolean | undefined | null;

/** Opciones de una petición al servidor de la Mesa de Ayuda. */
export interface HttpRequest {
  readonly method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  readonly path: string;
  readonly query?: Record<string, QueryValue>;
  readonly body?: unknown;
  readonly accessToken?: string;
}

/** Cliente HTTP que habla con la API y traduce sus errores a errores del dominio. */
export class HttpClient {
  constructor(
    private readonly baseUrl: string,
    private readonly timeoutMs: number,
  ) {}

  /** Envía la petición y devuelve el cuerpo JSON de la respuesta. */
  async request<T>({ method = "GET", path, query, body, accessToken }: HttpRequest): Promise<T> {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
    }
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }
    let response: Response;
    try {
      response = await fetch(this.buildUrl(path, query), {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        cache: "no-store",
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch {
      throw new UnavailableError(SharedMessages.unavailable);
    }
    const payload = await this.readPayload(response);
    if (!response.ok) {
      throw this.toError(response.status, payload);
    }
    return payload as T;
  }

  private buildUrl(path: string, query?: Record<string, QueryValue>): string {
    const url = new URL(`${this.baseUrl}${path}`);
    Object.entries(query ?? {}).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
    return url.toString();
  }

  private async readPayload(response: Response): Promise<unknown> {
    if (response.status === 204) {
      return null;
    }
    const text = await response.text();
    if (!text) {
      return null;
    }
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  private toError(status: number, payload: unknown): Error {
    const detail = this.readDetail(payload);
    if (status === 400) {
      const fieldErrors = this.readFieldErrors(payload);
      const general = detail ?? fieldErrors.non_field_errors?.[0];
      return new ValidationError(general ?? SharedMessages.invalidData, fieldErrors);
    }
    if (status === 401) {
      return new AuthenticationError(detail ?? SharedMessages.sessionExpired);
    }
    if (status === 403) {
      return new ForbiddenError(detail ?? SharedMessages.forbidden);
    }
    if (status === 404) {
      return new NotFoundError(detail ?? SharedMessages.notFound);
    }
    if (status === 429) {
      return new RateLimitError(detail ?? SharedMessages.unexpected);
    }
    return new UnavailableError(status >= 500 ? SharedMessages.unexpected : (detail ?? SharedMessages.unexpected));
  }

  private readDetail(payload: unknown): string | undefined {
    if (payload && typeof payload === "object" && "detail" in payload) {
      const detail = (payload as { detail: unknown }).detail;
      return typeof detail === "string" ? detail : undefined;
    }
    return undefined;
  }

  private readFieldErrors(payload: unknown): FieldErrors {
    if (!payload || typeof payload !== "object") {
      return {};
    }
    return Object.fromEntries(
      Object.entries(payload as Record<string, unknown>)
        .filter(([key]) => key !== "detail")
        .map(([key, value]) => [key, Array.isArray(value) ? value.map(String) : [String(value)]]),
    );
  }
}
