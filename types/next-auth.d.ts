import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      workspaceId: string;
      workspaceSlug: string;
      role: string;
    };
  }

  interface User {
    workspaceId?: string;
    workspaceSlug?: string;
    role?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    workspaceId?: string;
    workspaceSlug?: string;
    role?: string;
  }
}
