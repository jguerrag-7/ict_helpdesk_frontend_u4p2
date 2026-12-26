import type { AuthRepository, SignInResult } from "@/modules/auth/domain/auth-repository";
import type { Credentials } from "@/modules/auth/domain/credentials";
import type { Profile } from "@/modules/auth/domain/profile";
import { isRole, NO_ROLE_LABEL } from "@/modules/auth/domain/role";
import type { SessionTokens } from "@/modules/auth/domain/session-tokens";
import type { HttpClient } from "@/modules/shared/infrastructure/http-client";

interface ProfileDto {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  full_name: string;
  role: string | null;
  role_label: string;
  menu: Profile["menu"];
  permissions: Partial<Profile["permissions"]>;
}

interface LoginDto {
  access: string;
  refresh: string;
  user: ProfileDto;
}

interface DetailDto {
  detail: string;
}

const NO_MODULE_PERMISSIONS = { read: false, create: false, update: false, delete: false };

/** Permisos de los módulos que el servidor no informa. */
const NO_PERMISSIONS: Profile["permissions"] = {
  categories: NO_MODULE_PERMISSIONS,
  priorities: NO_MODULE_PERMISSIONS,
  tickets: { read: false, create: false, update: false, assign: false },
  users: NO_MODULE_PERMISSIONS,
};

/** Adaptador HTTP del puerto de autenticación. */
export class HttpAuthRepository implements AuthRepository {
  constructor(private readonly http: HttpClient) {}

  async signIn(credentials: Credentials): Promise<SignInResult> {
    const data = await this.http.request<LoginDto>({ method: "POST", path: "/api/auth/login/", body: credentials });
    return { tokens: { access: data.access, refresh: data.refresh }, profile: this.toProfile(data.user) };
  }

  async refresh(refreshToken: string): Promise<SessionTokens> {
    const data = await this.http.request<SessionTokens>({
      method: "POST",
      path: "/api/auth/refresh/",
      body: { refresh: refreshToken },
    });
    return { access: data.access, refresh: data.refresh ?? refreshToken };
  }

  async signOut(accessToken: string, refreshToken: string): Promise<void> {
    await this.http.request<DetailDto>({
      method: "POST",
      path: "/api/auth/logout/",
      body: { refresh: refreshToken },
      accessToken,
    });
  }

  async getProfile(accessToken: string): Promise<Profile> {
    return this.toProfile(await this.http.request<ProfileDto>({ path: "/api/auth/me/", accessToken }));
  }

  async changePassword(accessToken: string, currentPassword: string, newPassword: string): Promise<string> {
    const data = await this.http.request<DetailDto>({
      method: "POST",
      path: "/api/auth/change-password/",
      body: { current_password: currentPassword, new_password: newPassword },
      accessToken,
    });
    return data.detail;
  }

  private toProfile(dto: ProfileDto): Profile {
    return {
      id: dto.id,
      email: dto.email,
      username: dto.username,
      firstName: dto.first_name,
      lastName: dto.last_name,
      fullName: dto.full_name,
      displayName: dto.first_name || dto.username,
      role: isRole(dto.role) ? dto.role : null,
      roleLabel: dto.role_label || NO_ROLE_LABEL,
      menu: dto.menu.map((entry) => ({ ...entry, path: entry.path.replace(/\/+$/, "") || "/" })),
      permissions: { ...NO_PERMISSIONS, ...dto.permissions },
    };
  }
}
