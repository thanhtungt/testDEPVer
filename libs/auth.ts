import { type NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",

  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 60 * 10,
  },

  pages: {
    error: "/login-fail",
  },

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google") return true;

      try {
        const response = await fetch(`${process.env.MBI_API_URL}/api/GoogleAuth/google-login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ IdToken: account.id_token }),
        });

        if (!response.ok) {
          return false;
        }

        const data = await response.json();
        if (data?.success) {
          (user as any).backendId = data.user?.id ?? null;
          (user as any).authorization = data.authorization ?? null;
          (user as any).roleId = data.user?.roleId ?? null;
          return true;
        }

        return false;
      } catch {
        return false;
      }
    },

    async jwt({ token, user, account }) {
      if (account && user) {
        (token as any).userId = (user as any).id ?? (user as any).sub ?? null;
        token.email = (user as any).email ?? token.email ?? null;

        (token as any).accessToken = (account as any).access_token ?? null;
        (token as any).backendId = (user as any).backendId ?? null;
        (token as any).authorization = (user as any).authorization ?? null;
        (token as any).roleId = (user as any).roleId ?? null;
      }
      return token;
    },

    async session({ session, token }) {
      if (session?.user) {
        (session.user as any).id = (token as any).userId ?? null;
        if (token?.email) session.user.email = token.email as string;
      }

      (session as any).accessToken = (token as any).accessToken ?? null;
      (session as any).backendId = (token as any).backendId ?? null;
      (session as any).authorization = (token as any).authorization ?? null;
      (session as any).roleId = (token as any).roleId ?? null;

      return session;
    },

    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      if (url.startsWith(baseUrl)) return url;
      return `${baseUrl}/quote`;
    },
  },
};
