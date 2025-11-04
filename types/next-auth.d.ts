import { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    user?: (DefaultSession["user"] & {
      id?: string | null;
    }) | null;
    accessToken?: string | null;
    backendId?: string | null;
    authorization?: string | null;
    roleId?: number | null;
  }

  interface User extends DefaultUser {
    id?: string | null;
    backendId?: string | null;
    authorization?: string | null;
    roleId?: number | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string | null;
    email?: string | null;
    accessToken?: string | null;
    backendId?: string | null;
    authorization?: string | null;
    roleId?: number | null;
  }
}
